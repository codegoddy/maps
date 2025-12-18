"""add_improvement_tables

Revision ID: cdd98fa619f7
Revises: 004_add_report_confirmation
Create Date: 2025-12-17 16:20:18.165830

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import UUID


# revision identifiers, used by Alembic.
revision: str = 'cdd98fa619f7'
down_revision: Union[str, None] = '004_add_report_confirmation'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Create road_improvements table
    op.create_table(
        'road_improvements',
        sa.Column('id', UUID(as_uuid=True), primary_key=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('location', sa.String(255), nullable=True),
        sa.Column('status', sa.String(50), server_default='Scheduled', nullable=True),
        sa.Column('progress', sa.Integer(), server_default='0', nullable=True),
        sa.Column('start_date', sa.Date(), nullable=True),
        sa.Column('expected_completion', sa.Date(), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('team', sa.String(100), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=True),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=True),
    )
    op.create_index(op.f('ix_road_improvements_id'), 'road_improvements', ['id'])
    
    # Create improvement_comments table
    op.create_table(
        'improvement_comments',
        sa.Column('id', UUID(as_uuid=True), primary_key=True),
        sa.Column('improvement_id', UUID(as_uuid=True), sa.ForeignKey('road_improvements.id', ondelete='CASCADE'), nullable=False),
        sa.Column('user_id', UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='SET NULL'), nullable=True),
        sa.Column('author_name', sa.String(100), nullable=True),
        sa.Column('text', sa.Text(), nullable=False),
        sa.Column('likes', sa.Integer(), server_default='0', nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=True),
    )
    op.create_index(op.f('ix_improvement_comments_id'), 'improvement_comments', ['id'])


def downgrade() -> None:
    op.drop_index(op.f('ix_improvement_comments_id'), table_name='improvement_comments')
    op.drop_table('improvement_comments')
    op.drop_index(op.f('ix_road_improvements_id'), table_name='road_improvements')
    op.drop_table('road_improvements')

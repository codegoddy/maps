"""Add report admin confirmation fields

Revision ID: 004
Revises: 003_add_team_leader_contact
Create Date: 2024-12-17

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import UUID


# revision identifiers, used by Alembic.
revision = '004_add_report_confirmation'
down_revision = '7984d679ea94'
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Add admin confirmation fields to reports table
    op.add_column('reports', sa.Column('admin_confirmed', sa.Boolean(), nullable=True, server_default='false'))
    op.add_column('reports', sa.Column('confirmed_by', UUID(as_uuid=True), nullable=True))
    op.add_column('reports', sa.Column('confirmed_at', sa.DateTime(timezone=True), nullable=True))
    
    # Add foreign key constraint for confirmed_by
    op.create_foreign_key(
        'fk_reports_confirmed_by_users',
        'reports',
        'users',
        ['confirmed_by'],
        ['id']
    )


def downgrade() -> None:
    op.drop_constraint('fk_reports_confirmed_by_users', 'reports', type_='foreignkey')
    op.drop_column('reports', 'confirmed_at')
    op.drop_column('reports', 'confirmed_by')
    op.drop_column('reports', 'admin_confirmed')

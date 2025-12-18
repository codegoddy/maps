"""Add team_leader and team_contact to maintenance_tasks

Revision ID: 003
Revises: 002
Create Date: 2025-12-16

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '003_add_team_leader_contact'
down_revision: Union[str, None] = '002_convert_to_uuid'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Add team_leader and team_contact columns to maintenance_tasks
    op.add_column('maintenance_tasks', sa.Column('team_leader', sa.String(100), nullable=True))
    op.add_column('maintenance_tasks', sa.Column('team_contact', sa.String(100), nullable=True))


def downgrade() -> None:
    # Remove the columns
    op.drop_column('maintenance_tasks', 'team_contact')
    op.drop_column('maintenance_tasks', 'team_leader')

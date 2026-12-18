"""rename users hashed_password to password_hash

Revision ID: 0390245a32e8
Revises: 981013c09867
Create Date: 2026-12-18 11:02:13.303300

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '0390245a32e8'
down_revision: Union[str, Sequence[str], None] = '981013c09867'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.alter_column("users", "hashed_password", new_column_name="password_hash")


def downgrade() -> None:
    """Downgrade schema."""
    op.alter_column("users", "password_hash", new_column_name="hashed_password")
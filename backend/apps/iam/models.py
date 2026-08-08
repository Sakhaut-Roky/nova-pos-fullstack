"""
Tenant Schema IAM (Identity & Access Management) Models.
Isolated per tenant schema. Supports Hierarchical RBAC.
"""

import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager


class Role(models.Model):
    """
    Hierarchical Role Definition for RBAC (Role-Based Access Control).
    Levels: 100 = Super Admin, 80 = Tenant Admin, 50 = Branch Manager, 10 = Cashier.
    """
    ROLE_LEVELS = (
        (100, 'Super Admin'),
        (80, 'Tenant Admin / Owner'),
        (50, 'Branch Manager'),
        (10, 'Cashier / POS Operator'),
    )

    name = models.CharField(max_length=100, unique=True)
    hierarchy_level = models.IntegerField(choices=ROLE_LEVELS, default=10)
    description = models.TextField(blank=True, null=True)
    can_access_pos = models.BooleanField(default=True)
    can_manage_inventory = models.BooleanField(default=False)
    can_view_analytics = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Role"
        verbose_name_plural = "Roles"
        ordering = ['-hierarchy_level']

    def __str__(self):
        return f"{self.name} (Level {self.hierarchy_level})"


class UserManager(BaseUserManager):
    """Custom Manager for Tenant Isolated User model."""

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Email address is required')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(email, password, **extra_fields)


class User(AbstractUser):
    """
    Tenant Isolated Custom User Model using UUID primary keys.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    username = None  # Using email as unique identifier
    email = models.EmailField(unique=True, verbose_name="Email Address")
    phone_number = models.CharField(max_length=30, blank=True, null=True)
    
    role = models.ForeignKey(
        Role, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name="users"
    )
    
    is_pos_locked = models.BooleanField(
        default=False, 
        help_text="Locks cashier terminal session if suspicious activity is detected."
    )
    pin_code = models.CharField(
        max_length=6, 
        blank=True, 
        null=True, 
        help_text="Quick 4-6 digit PIN for fast terminal unlocking."
    )

    objects = UserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    class Meta:
        verbose_name = "User"
        verbose_name_plural = "Users"
        indexes = [
            models.Index(fields=['email']),
            models.Index(fields=['id']),
        ]

    def __str__(self):
        role_str = self.role.name if self.role else 'No Role'
        return f"{self.email} [{role_str}]"

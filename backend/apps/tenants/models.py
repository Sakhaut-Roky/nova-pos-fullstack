"""
Shared Schema Models for Tenant & Domain management using django-tenants.
Shared across all business accounts in the SaaS infrastructure.
"""

from django.db import models
from django_tenants.models import TenantMixin, DomainMixin


class Tenant(TenantMixin):
    """
    Represents an isolated business client (Tenant) in the Multi-Tenant SaaS platform.
    Each tenant automatically owns a dedicated PostgreSQL schema.
    """
    SUBSCRIPTION_TIERS = (
        ('FREE_TRIAL', 'Free Trial'),
        ('STARTER', 'Starter POS'),
        ('BUSINESS_PRO', 'Business Pro (Multi-Branch)'),
        ('ENTERPRISE', 'Enterprise Retail Chain'),
    )

    name = models.CharField(max_length=255, verbose_name="Business Name")
    paid_until = models.DateField(null=True, blank=True)
    on_trial = models.BooleanField(default=True)
    subscription_tier = models.CharField(
        max_length=50, 
        choices=SUBSCRIPTION_TIERS, 
        default='FREE_TRIAL'
    )
    is_active = models.BooleanField(default=True, help_text="Designates if this tenant account is active.")
    allow_negative_stock = models.BooleanField(
        default=False, 
        help_text="Tenant global flag allowing inventory stock to drop below zero."
    )
    created_on = models.DateField(auto_now_add=True)

    # Automatically drop or retain tenant schema on delete
    auto_drop_schema = True

    class Meta:
        verbose_name = "Tenant"
        verbose_name_plural = "Tenants"
        ordering = ['-created_on']

    def __str__(self):
        return f"{self.name} ({self.schema_name})"


class Domain(DomainMixin):
    """
    Represents subdomains or custom domains assigned to tenants for schema routing.
    Example: 'store1.ourpos.com' -> routes to schema 'tenant_store1'
    """
    class Meta:
        verbose_name = "Domain"
        verbose_name_plural = "Domains"

    def __str__(self):
        return self.domain

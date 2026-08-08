"""
Tenant Analytics Models.
Includes an unmanaged Django model mapping to a PostgreSQL Materialized View
for zero-latency dashboard reporting across millions of historical sales records.
"""

from django.db import models


class TenantDailySalesMatView(models.Model):
    """
    Unmanaged Model mapping to PostgreSQL Materialized View `tenant_daily_sales_mat_view`.
    Pre-aggregates total sales, discounts, taxes, and net revenue daily per tenant outlet.
    """
    id = models.CharField(max_length=100, primary_key=True)
    sales_date = models.DateField()
    warehouse_id = models.IntegerField()
    total_orders = models.IntegerField()
    gross_sales = models.DecimalField(max_digits=14, decimal_places=2)
    total_discounts = models.DecimalField(max_digits=14, decimal_places=2)
    total_taxes = models.DecimalField(max_digits=14, decimal_places=2)
    net_revenue = models.DecimalField(max_digits=14, decimal_places=2)

    class Meta:
        managed = False  # Django will not attempt table migrations
        db_table = 'tenant_daily_sales_mat_view'
        verbose_name = "Tenant Daily Sales Summary"
        verbose_name_plural = "Tenant Daily Sales Summaries"
        ordering = ['-sales_date']

    def __str__(self):
        return f"Date: {self.sales_date} - Orders: {self.total_orders} - Revenue: ${self.net_revenue}"

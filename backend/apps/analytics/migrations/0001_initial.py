from django.db import migrations


class Migration(migrations.Migration):

    initial = True

    dependencies = [
        ('pos', '__first__'),
    ]

    operations = [
        migrations.RunSQL(
            sql="""
            CREATE MATERIALIZED VIEW IF NOT EXISTS tenant_daily_sales_mat_view AS
            SELECT 
                (pos_sale.created_at::date || '-' || pos_sale.warehouse_id)::varchar(100) AS id,
                pos_sale.created_at::date AS sales_date,
                pos_sale.warehouse_id AS warehouse_id,
                COUNT(pos_sale.id)::int AS total_orders,
                COALESCE(SUM(pos_sale.subtotal), 0.00)::numeric(14,2) AS gross_sales,
                COALESCE(SUM(pos_sale.discount_amount), 0.00)::numeric(14,2) AS total_discounts,
                COALESCE(SUM(pos_sale.tax_amount), 0.00)::numeric(14,2) AS total_taxes,
                COALESCE(SUM(pos_sale.grand_total), 0.00)::numeric(14,2) AS net_revenue
            FROM pos_sale
            WHERE pos_sale.status = 'COMPLETED'
            GROUP BY pos_sale.created_at::date, pos_sale.warehouse_id;

            CREATE UNIQUE INDEX IF NOT EXISTS idx_tenant_daily_sales_mat_view 
            ON tenant_daily_sales_mat_view (sales_date, warehouse_id);
            """,
            reverse_sql="""
            DROP MATERIALIZED VIEW IF EXISTS tenant_daily_sales_mat_view;
            """
        )
    ]

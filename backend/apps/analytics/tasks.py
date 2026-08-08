"""
Celery Async Tasks for Analytics Engine.
Executes non-blocking materialized view refreshes in the background.
"""

from celery import shared_task
from django.db import connection


@shared_task(name="apps.analytics.tasks.refresh_sales_materialized_view")
def refresh_sales_materialized_view():
    """
    Refreshes the `tenant_daily_sales_mat_view` concurrently.
    The CONCURRENTLY keyword allows reads to continue without locking the view.
    """
    query = "REFRESH MATERIALIZED VIEW CONCURRENTLY tenant_daily_sales_mat_view;"
    try:
        with connection.cursor() as cursor:
            cursor.execute(query)
        return "Materialized view 'tenant_daily_sales_mat_view' refreshed successfully."
    except Exception as e:
        # Fallback if initial unique index refresh hasn't run yet
        fallback_query = "REFRESH MATERIALIZED VIEW tenant_daily_sales_mat_view;"
        with connection.cursor() as cursor:
            cursor.execute(fallback_query)
        return f"Materialized view refreshed with fallback: {str(e)}"

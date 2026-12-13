from django.contrib import admin, messages
from django.core.exceptions import ValidationError

from .models import Order, OrderItem
from .services import update_order_status


class OrderItemInline(admin.TabularInline):

    model = OrderItem
    extra = 0
    can_delete = False

    readonly_fields = (
        "game",
        "game_name",
        "quantity",
        "price",
        "subtotal",
    )

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "full_name",
        "total_price",
        "colored_status",
        "created_at",
    )

    list_filter = (
        "status",
        "created_at",
    )

    search_fields = (
        "id",
        "user__username",
        "full_name",
        "email",
        "phone",
    )

    readonly_fields = (
        "user",
        "full_name",
        "email",
        "phone",
        "city",
        "address",
        "total_price",
        "status",
        "created_at",
    )

    ordering = ("-created_at",)

    list_per_page = 20

    inlines = [OrderItemInline]

    actions = [
        "mark_processing",
        "mark_shipped",
        "mark_delivered",
        "mark_cancelled",
    ]

    @admin.display(description="Status")
    def colored_status(self, obj):

        from django.utils.html import format_html

        colors = {
            "pending": "#eab308",
            "processing": "#3b82f6",
            "shipped": "#a78bfa",
            "delivered": "#22c55e",
            "cancelled": "#ef4444",
        }

        return format_html(
            '<span style="color:{}; font-weight:bold;">{}</span>',
            colors.get(obj.status, "#94a3b8"),
            obj.get_status_display()
        )

    def change_status(self, request, queryset, new_status):

        if not self.has_change_permission(request):
            self.message_user(
                request,
                "Permission denied.",
                messages.ERROR
            )
            return

        success = 0

        for order in queryset:

            try:

                update_order_status(
                    order.id,
                    new_status
                )

                success += 1

            except ValidationError as error:

                self.message_user(
                    request,
                    f"Order #{order.id}: {error.message}",
                    messages.ERROR
                )

        if success:

            self.message_user(
                request,
                f"{success} order(s) updated successfully.",
                messages.SUCCESS
            )

    @admin.action(
        description="Mark selected orders as Processing"
    )
    def mark_processing(self, request, queryset):

        self.change_status(
            request, queryset, "processing"
        )

    @admin.action(
        description="Mark selected orders as Shipped"
    )
    def mark_shipped(self, request, queryset):

        self.change_status(
            request, queryset, "shipped"
        )

    @admin.action(
        description="Mark selected orders as Delivered"
    )
    def mark_delivered(self, request, queryset):

        self.change_status(
            request, queryset, "delivered"
        )

    @admin.action(
        description="Cancel selected orders and restore stock"
    )
    def mark_cancelled(self, request, queryset):

        self.change_status(
            request, queryset, "cancelled"
        )

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
from django.db import transaction
from django.db.models import F
from django.core.exceptions import ValidationError

from games.models import Game
from .models import Order


ALLOWED_TRANSITIONS = {
    "pending": ["processing", "cancelled"],
    "processing": ["shipped", "cancelled"],
    "shipped": ["delivered"],
    "delivered": [],
    "cancelled": [],
}


@transaction.atomic
def update_order_status(order_id, new_status):

    order = Order.objects.select_for_update().get(
        id=order_id
    )

    old_status = order.status

    if old_status == new_status:
        return order

    allowed = ALLOWED_TRANSITIONS.get(
        old_status, []
    )

    if new_status not in allowed:

        raise ValidationError(
            f"Cannot change status from "
            f"{old_status} to {new_status}."
        )

    updated = Order.objects.filter(
        id=order.id,
        status=old_status
    ).update(status=new_status)

    if not updated:
        raise ValidationError(
            "Order status has already changed."
        )

    if new_status == "cancelled":

        for item in order.items.all():

            if item.game_id is not None:

                Game.objects.filter(
                    id=item.game_id
                ).update(
                    stock=F("stock") + item.quantity
                )

    order.refresh_from_db()

    return order
from decimal import Decimal

from django.db import transaction
from django.db.models import F

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError

from games.models import Game
from .models import Order, OrderItem

from .serializers import (
    OrderSerializer,
    CheckoutSerializer
)


class CheckoutView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        quantities = {}

        for item in data["items"]:

            game_id = item["game_id"]

            quantities[game_id] = (
                quantities.get(game_id, 0)
                + item["quantity"]
            )

        order = Order.objects.create(
            user=request.user,
            full_name=data["full_name"],
            email=data["email"],
            phone=data["phone"],
            city=data["city"],
            address=data["address"]
        )

        total = Decimal("0.00")

        for game_id, quantity in sorted(quantities.items()):

            try:

                game = Game.objects.select_for_update().get(
                    id=game_id
                )

            except Game.DoesNotExist:

                raise ValidationError(
                    {"detail": "Game not found."}
                )

            if game.stock < quantity:

                raise ValidationError({
                    "detail": f"Not enough stock for {game.name}"
                })

            price = game.price

            if (
                game.discount_price is not None
                and game.discount_price < game.price
            ):
                price = game.discount_price

            updated = Game.objects.filter(
                id=game.id,
                stock__gte=quantity
            ).update(
                stock=F("stock") - quantity
            )

            if not updated:

                raise ValidationError({
                    "detail": f"Not enough stock for {game.name}"
                })

            OrderItem.objects.create(
                order=order,
                game=game,
                game_name=game.name,
                quantity=quantity,
                price=price
            )

            total += price * quantity

        order.total_price = total

        order.save(update_fields=["total_price"])

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED
        )


class OrderListView(generics.ListAPIView):

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related("items").order_by("-created_at")


class OrderDetailView(generics.RetrieveAPIView):

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related("items")
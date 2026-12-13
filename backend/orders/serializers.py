from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):

    subtotal = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "game",
            "game_name",
            "quantity",
            "price",
            "subtotal"
        ]


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "full_name",
            "email",
            "phone",
            "city",
            "address",
            "total_price",
            "status",
            "created_at",
            "items"
        ]


class CheckoutItemSerializer(serializers.Serializer):

    game_id = serializers.IntegerField(min_value=1)
    quantity = serializers.IntegerField(min_value=1)


class CheckoutSerializer(serializers.Serializer):

    full_name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    phone = serializers.CharField(max_length=30)
    city = serializers.CharField(max_length=100)
    address = serializers.CharField(max_length=1000)

    items = CheckoutItemSerializer(
        many=True,
        allow_empty=False
    )
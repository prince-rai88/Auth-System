from rest_framework import serializers

from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    user = serializers.ReadOnlyField(source="user.id")

    class Meta:
        model = Task
        fields = ["id", "title", "description", "completed", "user", "created_at"]
        read_only_fields = ["id", "user", "created_at"]

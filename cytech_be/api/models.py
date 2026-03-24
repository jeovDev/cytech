from django.db import models

class Tenant(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True, null=True)

    class Meta:
        db_table = "tenants"
        managed = False

class Alert(models.Model):
    id = models.AutoField(primary_key=True)
    tenant = models.CharField(max_length=100)
    title = models.SlugField(unique=True)
    description = models.TextField(blank=True, null=True)
    severity = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    source = models.CharField(max_length=100)
    affected = models.CharField(max_length=100)
    ip = models.CharField(max_length=100)
    date = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "alerts"
        managed = False
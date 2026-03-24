from ninja import NinjaAPI
from ninja.schema import Schema
from api.models import Tenant
from api.models import Alert
api = NinjaAPI()


class TenantSchema(Schema):
    id : int | None = None
    name : str
    slug : str
    description : str | None = None

class AlertSchema(Schema):
    id : int | None = None
    tenant : str | None = None
    title : str | None = None
    description : str | None = None
    severity : str | None = None
    category : str | None = None
    source : str | None = None
    affected : str | None = None
    ip : str | None = None

class PaginatedAlert(Schema):
    total: int
    page: int
    page_size: int
    results: list[AlertSchema]







@api.get("/tenants")
def list_tenants(request):
    return list(Tenant.objects.all().values())


@api.get("/tenants/{tenant_id}")
def get_tenant(request, tenant_id: int):
    tenant = Tenant.objects.filter(id=tenant_id).first()
    if tenant:
        return tenant
    return {"error": "Tenant not found"}

@api.post("/tenants", response=TenantSchema)  
def create_tenant(request, data: TenantSchema):
    tenant = Tenant.objects.create(**data.dict())
    return tenant  


# ======================ALERTS=========================

# @api.get("/alerts")
# def list_alerts(request):
#     return list(Alert.objects.all().values())
@api.get("/alerts", response=PaginatedAlert)
def list_alerts(request, page: int = 1, page_size: int = 10):

    qs = Alert.objects.all().order_by("id") 
    total = qs.count()

    start = (page - 1) * page_size
    end = start + page_size

    alerts = qs[start:end]
    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "results": list(alerts.values()),  
    }

@api.get("/alerts/{tenant_id}", response=list[AlertSchema])
def get_alerts_by_tenant(request, tenant_id: int):   
    alerts = Alert.objects.filter(tenant=tenant_id)  
    return list(alerts) 

@api.post("/alerts", response=AlertSchema)  
def create_alert(request, data: AlertSchema):
    alert = Alert.objects.create(**data.dict())
    return alert  




    
# @api.put("/employees/{employee_id}")
# def update_employee(request, employee_id: int, data: EmployeeSchema):
#     employee = Employee.objects.filter(id=employee_id).first()
#     if not employee:
#         return {"error": "Employee not found"}
#     for key, value in data.dict().items():
#         setattr(employee, key, value)
#     employee.save()
#     return employee


# @api.delete("/employees/{employee_id}")
# def delete_employee(request, employee_id: int):
#     employee = Employee.objects.filter(id=employee_id).first()
#     if not employee:
#         return {"error": "Employee not found"}
#     employee.delete()
#     return {"success": True}
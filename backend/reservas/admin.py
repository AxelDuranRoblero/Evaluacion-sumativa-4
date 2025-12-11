from django.contrib import admin
from .models import Mesa, Reserva

@admin.register(Mesa)
class MesaAdmin(admin.ModelAdmin):
    list_display = ('numero', 'capacidad')
    list_filter = ('capacidad',)
    search_fields = ('numero',)
    ordering = ('numero',)


@admin.register(Reserva)
class ReservaAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'telefono', 'fechaReserva', 'hora', 
                    'cantidadPersonas', 'estado', 'mesa')
    list_filter = ('estado', 'fechaReserva', 'mesa')
    search_fields = ('nombre', 'telefono')
    date_hierarchy = 'fechaReserva'
    ordering = ('fechaReserva', 'hora')
    
    fieldsets = (
        ('Información del Cliente', {
            'fields': ('nombre', 'telefono')
        }),
        ('Detalles de la Reserva', {
            'fields': ('fechaReserva', 'hora', 'cantidadPersonas', 'mesa')
        }),
        ('Estado y Observaciones', {
            'fields': ('estado', 'observacion')
        }),
    )
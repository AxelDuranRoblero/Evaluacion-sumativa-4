from rest_framework import serializers
from .models import Mesa, Reserva


class MesaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mesa
        fields = '__all__'


class ReservaSerializer(serializers.ModelSerializer):
    mesaInfo = MesaSerializer(source='mesa', read_only=True)
    
    class Meta:
        model = Reserva
        fields = ['id', 'nombre', 'telefono', 'fechaReserva', 'hora', 
                  'cantidadPersonas', 'estado', 'mesa', 'mesaInfo', 
                  'observacion', 'fechaCreacion']
        read_only_fields = ['fechaCreacion']
    
    def validate_cantidadPersonas(self, value):
        if value < 1 or value > 15:
            raise serializers.ValidationError(
                "La cantidad de personas debe estar entre 1 y 15."
            )
        return value
    
    def validate(self, data):
        if 'mesa' in data and 'cantidadPersonas' in data:
            mesa = data['mesa']
            cantidad = data['cantidadPersonas']
            if cantidad > mesa.capacidad:
                raise serializers.ValidationError({
                    'cantidadPersonas': f"La mesa {mesa.numero} solo tiene capacidad para {mesa.capacidad} personas."
                })
        return data
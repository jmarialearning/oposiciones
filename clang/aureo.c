#include <stdio.h>
#include <math.h>
int main(){
    int tipoLado;
    printf("Introduce 1 si tienes el lado corto y 2 si tienes el largo.\t");
    scanf_s("%d", &tipoLado); //Scanf está depreciada
    if (tipoLado != 1 && tipoLado != 2){
        printf("\nError. Selecciona la opción correcta");
        return 1;
    }
    double phi = (1.0f + sqrt(5.0f))/2.0f;
    switch (tipoLado) {
        case 1:
            float ladoCorto;
            printf("\nIntroduce el lado corto:\t");
            scanf_s("%f", &ladoCorto);
            float ladoLargo = phi * ladoCorto;
            printf("Tienes que dibujar el lado largo de %lf para un lado corto de %lf", ladoLargo, ladoCorto);
            break;
        case 2:
            float ladoLargo2;
            printf("\nIntroduce el lado largo:\t");
            scanf_s("%f", &ladoLargo2);
            float ladoCorto2 = phi / ladoLargo2;
            printf("Tienes que dibujar el lado corto de %lf para un lado corto de %lf", ladoCorto2, ladoLargo2);
            break;
        default:
            printf("Selección errónea");
            return 1;
    }
}

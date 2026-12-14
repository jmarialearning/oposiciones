#!/bin/bash
echo "¿Cuántas filas quieres en el triángulo?"
read filas
for ((i=1;i<=filas;i++)); do
    for((j=1;j<=i;j++)); do
	printf '*'
    done
    printf '\n'
done
echo "Triángulo hecho. Como las pirámides de Keops, Kefrén y Micerinos."
exit 0

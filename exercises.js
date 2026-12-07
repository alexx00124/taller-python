// Cada grupo sigue la numeración del documento original. Las pruebas automáticas
// buscan los resultados numéricos; no imponen un formato de salida concreto.
const groups = [
  ["Comparaciones", [
    ["1", "El mayor de dos", "Lee dos números distintos e imprime el mayor. Si son iguales, avisa y vuelve a pedir ambos.", "Primero compara si los números son iguales con ==. Si lo son, usa while para pedirlos de nuevo. Después, usa if para comprobar si el primero es mayor; en caso contrario, el segundo es mayor.", [["8\n3",["8"]],["2\n9",["9"]],["4\n4\n2\n7",["7"]]]],
    ["1a", "El menor de dos", "Lee dos números e imprime el menor.", "Usa if para preguntar si el primer número es menor que el segundo. Si la condición es verdadera, muestra el primero; con else, muestra el segundo. Ejemplo: si lees 8 y luego 3, el menor es 3.", [["8\n3",["3"]],["-2\n9",["-2"]]]],
    ["1b", "Suma de dos números", "Lee dos números e imprime su suma.", "Convierte cada entrada con int() o float().", [["8\n3",["11"]],["-2\n9",["7"]]]]
  ]],
  ["Mayor y menor", [
    ["2", "Tres valores distintos", "Lee tres números. Si hay valores iguales, muestra una alerta; de lo contrario, imprime el mayor y el menor.", "Primero comprueba si hay repetidos: a == b or a == c or b == c. La palabra or significa «o»: basta con que una comparación sea verdadera. Si no hay iguales, puedes comparar los valores o usar max() y min().", [["8\n3\n5",["8","3"]],["-2\n9\n0",["9","-2"]]]],
    ["2a", "Analiza la solución", "Explica con comentarios por qué el algoritmo del PDF no resuelve completamente el ejercicio 2. Después usa print() para mostrar tu conclusión.", "¿Comprueba valores iguales? ¿Muestra también el menor?"],
    ["2b", "Corrige el algoritmo", "Escribe en Python el algoritmo corregido: lee tres valores, alerta si hay repetidos y, si son distintos, muestra el mayor y el menor.", "Valida primero las igualdades y luego usa max() y min().", [["1\n8\n3",["8","1"]]]],
    ["2c", "El menor de tres", "Lee tres números distintos e imprime el menor.", "Compara los tres valores o usa min().", [["8\n3\n5",["3"]],["-2\n9\n0",["-2"]]]],
    ["2d", "Cuatro números", "Lee cuatro números diferentes e imprime el mayor y el menor.", "Puedes usar max() y min().", [["8\n3\n5\n1",["8","1"]],["-5\n-2\n4\n7",["7","-5"]]]]
  ]],
  ["Ciclos y sumatorias", [
    ["3", "Suma del 1 al 10", "Calcula e imprime la suma de los enteros del 1 al 10.", "Usa un acumulador y un ciclo for.", [["",["55"]]]],
    ["3a", "Múltiplos de cinco", "Imprime los múltiplos de 5 entre 1 y 100 y, al final, su suma.", "range(5, 101, 5) genera los valores.", [["",["5","100","1050"]]]],
    ["3b", "Suma de números pares", "Imprime los números pares entre 1 y 100 y, al final, su suma.", "Prueba range(2, 101, 2).", [["",["2","100","2550"]]]],
    ["3c", "Impares entre 300 valores", "Lee 300 números enteros. Imprime cuántos son impares y la suma de los impares.", "Acumula solo los valores cuyo residuo al dividir entre 2 no sea cero.", [[Array(300).fill("1").join("\n"),["300","300"]]]]
  ]],
  ["Figuras geométricas", [
    ["4", "Hipotenusa", "Lee las longitudes positivas de dos catetos e imprime la hipotenusa.", "Usa (a ** 2 + b ** 2) ** 0.5.", [["3\n4",["5"]],["5\n12",["13"]]]],
    ["4a", "Corrige la hipotenusa", "El diagrama del PDF usa una fórmula incorrecta. Escribe con comentarios qué falta y un programa que lea los catetos y muestre la hipotenusa correcta.", "El teorema de Pitágoras usa la suma de los cuadrados.", [["3\n4",["5"]]]],
    ["4b", "Área de un cuadrado", "Lee la longitud de un lado e imprime el área del cuadrado.", "Multiplica lado por lado.", [["4",["16"]],["3",["9"]]]],
    ["5", "Cilindro", "Lee el radio y la altura. Imprime el volumen y el área lateral del cilindro, como en el diagrama del PDF.", "Usa math.pi, volumen = πr²h y área lateral = 2πrh.", [["1\n1",["3.14","6.28"]]]],
    ["5a", "Área de un rectángulo", "Lee la base y la altura e imprime el área.", "Multiplica base por altura.", [["4\n3",["12"]],["5\n2",["10"]]]]
  ]],
  ["Condiciones", [
    ["6", "¿Par o impar?", "Lee un número entero e indica si es par o impar.", "El operador % calcula el residuo de una división.", [["4",["par"]],["7",["impar"]]]],
    ["6a", "Completa la condición", "Completa en Python el algoritmo del PDF: lee un entero y muestra si es par o impar.", "La condición es numero % 2 == 0.", [["6",["par"]],["9",["impar"]]]],
    ["6b", "Cuenta por rangos", "Lee primero la cantidad n de números y luego los n valores. Muestra cuántos están entre 50 y 75 inclusive, cuántos son mayores de 80 y cuántos menores de 30. Si n es 0, termina.", "Usa tres contadores y un ciclo for.", [["5\n50\n75\n81\n29\n40",["2","1","1"]]]],
    ["7", "Notas en letras", "Lee una nota entera del 1 al 20 e imprime su letra: A (19–20), B (16–18), C (13–15), D (10–12), E (1–9).", "Usa if y elif en orden descendente.", [["20",["A"]],["16",["B"]],["14",["C"]],["10",["D"]],["5",["E"]]]],
    ["7a", "Notas con ciclos y casos", "Convierte notas del 1 al 20 a letras. Usa while para repetir la lectura hasta introducir 0 y match/case para clasificar cada nota.", "Puedes usar case con una condición: case n if n >= 19.", [["20\n14\n0",["A","C"]]]],
    ["8", "Ordenar dos números", "Lee dos números e imprímelos de menor a mayor.", "Si el primero es mayor que el segundo, intercámbialos.", [["8\n3",["3","8"]],["2\n9",["2","9"]]]],
    ["8a", "Cien números naturales", "Imprime los números naturales del 1 al 100 usando while.", "Inicializa un contador en 1 y auméntalo en cada vuelta.", [["",["1","100"]]]]
  ]],
  ["Números primos", [
    ["9", "¿Es primo?", "Lee un entero positivo e indica si es primo. Recuerda que 1 no es primo.", "Busca divisores usando % y controla el caso n < 2.", [["2",["primo"]],["1",["no"]],["9",["no"]]]],
    ["9a", "Corrige el algoritmo primo", "Explica en comentarios los errores del ejercicio 9 del PDF y escribe un programa corregido que indique si un entero positivo es primo.", "Revisa el residuo, el avance del contador y el caso del 1.", [["1",["no"]],["9",["no"]],["2",["primo"]]]],
    ["9b", "Múltiplos de dos", "Imprime cuáles de los números del 1 al 20 son múltiplos de 2.", "Usa un ciclo y comprueba n % 2 == 0.", [["",["2","20"]]]],
    ["9c", "Horas a minutos", "Calcula e imprime cuántos minutos hay en 5 horas.", "Una hora tiene 60 minutos.", [["",["300"]]]]
  ]],
  ["Pagos y conversiones", [
    ["10", "Pago de estacionamiento", "Lee hora y minuto de entrada y luego hora y minuto de salida, cada dato en una línea. Calcula el pago: primera hora 1000 y cada hora adicional iniciada 600. Supón una estancia positiva menor de 24 horas; si la salida es anterior a la entrada, es al día siguiente.", "Convierte ambas horas a minutos y redondea la duración hacia arriba.", [["10\n0\n11\n0",["1000"]],["10\n0\n11\n1",["1600"]],["23\n30\n0\n30",["1000"]]]],
    ["10a", "Entradas con descuento", "Lee el precio de una entrada y la cantidad (de 1 a 4). Imprime el total: 2 entradas tienen 10% de descuento, 3 tienen 15% y 4 tienen 20%.", "Calcula el subtotal y después aplica el descuento correspondiente.", [["100\n2",["180"]],["100\n4",["320"]]]],
    ["11", "De km/h a m/s", "Lee una velocidad en kilómetros por hora y conviértela a metros por segundo.", "Divide la velocidad entre 3.6.", [["36",["10"]],["72",["20"]]]],
    ["11a", "De m/s a km/h", "Lee una velocidad en metros por segundo y conviértela a kilómetros por hora.", "Multiplica la velocidad por 3.6.", [["10",["36"]],["5",["18"]]]],
    ["12", "Promedio de notas", "Lee notas hasta que se introduzca 0. Imprime el promedio de las notas ingresadas; si no hay ninguna, muestra un aviso.", "Lleva una suma y un contador. No incluyas el 0.", [["10\n20\n0",["15"]]]],
    ["12a", "Media aritmética", "Lee la cantidad de números y luego cada número. Imprime su media aritmética.", "Divide la suma de los valores entre la cantidad.", [["3\n2\n4\n6",["4"]]]]
  ]],
  ["Nómina y caja", [
    ["13", "Nómina de obreros", "Lee las horas trabajadas por cada uno de 50 obreros. Imprime el salario de cada uno a 30000 por hora y el total de la nómina.", "Usa un ciclo y acumula cada salario.", [[Array(50).fill("1").join("\n"),["30000","1500000"]]]],
    ["13a", "El contador de obreros", "Explica mediante comentarios qué pasaría si no se decrementa el número de obreros en el algoritmo del PDF. Usa print() para mostrar tu conclusión.", "Piensa en cuándo dejaría de cumplirse la condición del ciclo."],
    ["13b", "Nómina con for", "Resuelve la nómina de 50 obreros usando for: lee las horas de cada uno y muestra cada salario y el total, a 30000 por hora.", "for _ in range(50) repite exactamente 50 veces.", [[Array(50).fill("1").join("\n"),["30000","1500000"]]]],
    ["13c", "Nómina con while", "Resuelve la nómina de 50 obreros usando while. Python no tiene una estructura repeat nativa: usa while para conseguir el mismo resultado.", "Incrementa un contador después de cada obrero.", [[Array(50).fill("1").join("\n"),["30000","1500000"]]]],
    ["14", "Caja registradora", "Lee códigos de producto y sus precios, cada dato en una línea. Un código vacío termina la compra. Imprime subtotal, IVA del 15% y total.", "Lee el precio solamente si el código no está vacío.", [["A\n100\nB\n100\n",["200","30","230"]]]],
    ["14a", "Caja con decisiones", "Realiza la caja registradora usando if para detectar el código vacío y un ciclo para leer varios productos. Muestra subtotal, IVA del 15% y total.", "if por sí solo no repite la lectura; combínalo con while.", [["A\n100\n",["100","15","115"]]]]
  ]],
  ["Días y billetes", [
    ["15", "Convertir días", "Lee una cantidad entera no negativa de días y descompónla en años de 365 días, meses de 30, semanas de 7 y días restantes usando while. Imprime los cuatro valores.", "Resta cada unidad mientras sea posible. Son unidades aproximadas, no fechas reales.", [["400",["1","1","0","5"]],["7",["0","0","1","0"]]]],
    ["15a", "Días con repetición", "Descompón días en años de 365, meses de 30, semanas de 7 y días restantes. Python no tiene repeat: utiliza while para repetir las restas.", "Presta atención a los valores exactamente iguales a 365, 30 y 7.", [["400",["1","1","0","5"]]]],
    ["15b", "Días con decisiones", "Descompón días en años de 365, meses de 30, semanas de 7 y días restantes. Usa if para controlar las decisiones y división entera para calcular cantidades.", "Usa // para el cociente y % para el resto.", [["400",["1","1","0","5"]]]],
    ["16", "Desglose de billetes", "Lee un monto entero no negativo. Imprime cuántos billetes de 50000, 20000, 10000, 5000 y 1000 hacen falta, y el resto. Incluye un comentario con el enunciado que deduces del diagrama.", "Compara el monto restante, no el monto original; usa // y %.", [["88000",["1","1","1","1","3","0"]],["1250",["0","0","0","0","1","250"]]]]
  ]]
];

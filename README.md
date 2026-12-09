<div align="center">

<a href="https://nodejs.org/en" target="_blank"><img src="https://user-images.githubusercontent.com/3438503/260495760-ca5d8c24-b382-43d9-8fbe-d905b4b208f0.png" width="260" alt="Logo de Node.js" /></a>

# Clase 11 de Node.js

### Kopius · The Academy · Cohort 05 · M3

**Testing de software: de la pirámide a tu primer test con Jest y TypeScript**

![Node.js](https://img.shields.io/badge/Node.js-24.x_LTS-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-NodeNext-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-30.x-C21325?style=for-the-badge&logo=jest&logoColor=white)

</div>

---

## Objetivos de la clase

| Bloque                             | Objetivo pedagógico                                     | Entregable en el proyecto                           |
| ---------------------------------- | ------------------------------------------------------- | --------------------------------------------------- |
| **1–5. Fundamentos y tipos**       | Distinguir qué se verifica y cómo se ejecuta una prueba | Clasificar pruebas con ejemplos de la API de turnos |
| **6–7. Pirámide y cono de helado** | Elegir el nivel de prueba según el riesgo y el costo    | Distribuir casos entre unitarios, integración y E2E |
| **8–10. Tests unitarios**          | Reconocer un buen unitario y separar los pasos de AAA   | Diseñar casos para una regla del dominio            |
| **11. Jest**                       | Configurar Jest, escribir pruebas y leer el reporte     | Una suite en TypeScript con reporte de cobertura    |
| **12. Tarea 017**                  | Integrar el entorno de pruebas al proyecto anterior     | Jest configurado sin cambiar el build de producción |

---

## CONTENIDO

- [1. Introducción al testing](#1-introducción-al-testing)
- [2. Tipos de tests de software](#2-tipos-de-tests-de-software)
- [3. ¿Qué entendemos por testing?](#3-qué-entendemos-por-testing)
- [4. Test manuales y automáticos](#4-test-manuales-y-automáticos)
- [5. Test funcionales vs no funcionales](#5-test-funcionales-vs-no-funcionales)
  - [5.1 Tests funcionales](#51-tests-funcionales)
  - [5.2 Tests no funcionales](#52-tests-no-funcionales)
- [6. Pirámide de testing](#6-pirámide-de-testing)
- [7. Antipatrón del cono de helado](#7-antipatrón-del-cono-de-helado)
- [8. Tests unitarios](#8-tests-unitarios)
- [9. Características de los tests unitarios](#9-características-de-los-tests-unitarios)
- [10. Anatomía de un test unitario (AAA)](#10-anatomía-de-un-test-unitario-aaa)
- [11. Jest, el framework de testing para JavaScript](#11-jest-el-framework-de-testing-para-javascript)
  - [11.1 Características](#111-características)
  - [11.2 Instalación y configuración](#112-instalación-y-configuración)
  - [11.3 Nuestro primer test](#113-nuestro-primer-test)
  - [11.4 Aserciones](#114-aserciones)
  - [11.5 Organización y estructura](#115-organización-y-estructura)
  - [11.6 Gestión del estado: before y after](#116-gestión-del-estado-before-y-after)
  - [11.7 Code coverage](#117-code-coverage)
- [12. Tarea 017: implementar un entorno de testing con Jest para TypeScript](#12-tarea-017-implementar-un-entorno-de-testing-con-jest-para-typescript)

---

## 1. Introducción al testing

Una buena arquitectura no compensa un programa que no cumple lo que promete, antes de evaluar qué tan elegante quedó un cambio, necesitamos poder comprobar que el sistema sigue funcionando.

Esto importa cada vez que ampliamos el proyecto. Si cambiás la forma de reservar un turno, no solo querés saber si la funcionalidad nueva anda: también querés saber si lo que ya funcionaba sigue funcionando. Una suite que podés ejecutar en cada cambio te da esa devolución sin repetir a mano todos los escenarios.

**TypeScript y los tests se complementan.** El compilador puede detectar que le pasaste un `string` a una función que espera un `number`. No puede deducir que una duración de `0` minutos viola una regla del hospital. Para eso hay que ejecutar el código y verificar qué hace.

## 2. Tipos de tests de software

No todas las pruebas responden la misma pregunta. Para distinguirlas, separá tres decisiones:

| Pregunta                            | Clasificación                       | Ejemplo con los turnos                                                                     |
| ----------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------ |
| **¿Cómo se ejecuta?**               | Manual o automática                 | Una persona prueba el formulario, o un script envía la solicitud y verifica la respuesta.  |
| **¿Qué verifica?**                  | Funcional o no funcional            | Se rechaza una duración inválida, o la API responde dentro del tiempo acordado bajo carga. |
| **¿Cuánto del sistema interviene?** | Unitario, integración o sistema/E2E | Una regla aislada, el repositorio con la base de datos, o un flujo por HTTP.               |

Las etiquetas se combinan. Un test de la función de duración escrito en Jest es **automático, funcional y unitario** a la vez. Si verificás esa misma regla a mano usando el formulario, sigue siendo funcional, pero ya no es automático ni unitario.

## 3. ¿Qué entendemos por testing?

**El testing reúne técnicas para comprobar si un sistema cumple requisitos definidos.** No alcanza con ejecutar una función y mirar qué devuelve: para saber si está bien, necesitás un resultado esperado que surja del requisito, no de copiar lo que hace hoy el código.

| Parte de la prueba    | Ejemplo                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| **Escenario inicial** | La duración debe ser un entero positivo. Usamos `0` minutos para probar el límite inferior.            |
| **Ejecución**         | Llamamos a `isValidDuration(0)`.                                                                       |
| **Evaluación**        | La regla debe devolver `false`. Si devuelve `true`, encontramos una diferencia respecto del requisito. |

> [!IMPORTANT]
> Si el test pasa, sabemos que el caso elegido se comportó como esperábamos. No sabemos todavía qué pasa con decimales, números negativos u otros valores. Una prueba puede revelar un error; una suite verde no prueba su ausencia.

## 4. Test manuales y automáticos

| Forma de ejecución | Cómo funciona                                                                               | Cuándo conviene                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Manual**         | Una persona prepara el escenario, interactúa con el sistema y evalúa lo que observa.        | Para explorar un flujo nuevo, notar problemas inesperados o juzgar si un mensaje se entiende.  |
| **Automática**     | Un programa prepara los datos, ejecuta el escenario y compara el resultado con lo esperado. | Para repetir verificaciones claras y estables después de cada cambio, sin intervención humana. |

Una prueba manual también puede seguir pasos reproducibles: «Ingresá `0` minutos, enviá el formulario y comprobá que indique qué valor corregir». Al automatizar, podemos comprobar sin intervención que el formulario rechaza `0`; decidir si el mensaje ayuda a una persona a corregirlo puede requerir observación humana.

La automatización tiene un costo de escritura y mantenimiento, pero amortiza el trabajo cuando repetimos las mismas verificaciones. **Automatizá lo que se repite y tiene un criterio claro; reservá tiempo manual para explorar y evaluar lo que no conviene reducir a una aserción.**

## 5. Test funcionales vs no funcionales

Es la diferencia entre **qué debe hacer** el sistema y **bajo qué condiciones o con qué nivel de calidad** debe hacerlo. Una misma operación puede tener ambos requisitos: la API debe recuperar el turno correcto y responder a tiempo cuando hay muchas consultas.

### 5.1 Tests funcionales

Verifican un comportamiento observable contra la especificación. Pueden comprobar una regla, que varios componentes interactúen correctamente o que el sistema completo resuelva una operación.

| Tipo                                  | Pregunta que responde                                          | Ejemplo                                                                      |
| ------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Unitario**                          | ¿La regla funciona por sí sola?                                | `isValidDuration(0)` devuelve `false`, sin servidor ni base de datos.        |
| **Integración**                       | ¿Estos componentes funcionan juntos?                           | El repositorio escribe y lee un turno usando una base de datos de prueba.    |
| **Sistema o extremo a extremo (E2E)** | ¿Puede el usuario completar el recorrido a través del sistema? | Un cliente crea un turno por HTTP y confirma que puede consultarlo por HTTP. |
| **Regresión**                         | ¿El cambio rompió un comportamiento que ya funcionaba?         | Después de cambiar la validación, volvemos a comprobar que `0` se rechaza.   |

**Regresión no es un cuarto nivel de la pirámide.** Tanto el unitario de duración como el recorrido completo sirven como pruebas de regresión si los volvés a ejecutar para proteger un comportamiento existente.

### 5.2 Tests no funcionales

Evalúan atributos como rendimiento, disponibilidad, accesibilidad o usabilidad. Para que el resultado sea interpretable, acordá **qué vas a observar, en qué condiciones y qué cuenta como aceptable**.

| Tipo              | Ejemplo de comprobación                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Carga**         | Observar cómo responde la consulta de turnos con 10, 25 y 50 solicitudes por segundo durante cinco minutos en cada nivel. |
| **Velocidad**     | Con una carga y un entorno definidos, verificar que al menos el 95 % de las consultas responda en 300 ms o menos.         |
| **Usabilidad**    | Observar si una persona puede reservar un turno sin asistencia y registrar dónde se confunde o se detiene.                |
| **Accesibilidad** | Comprobar que el flujo de reserva se pueda completar con teclado y que el foco resulte visible.                           |

Los valores de rendimiento de la tabla ilustran cómo expresar un criterio: **no son requisitos del proyecto ni metas universales**.

## 6. Pirámide de testing

La pirámide de Mike Cohn organiza los tests según cuánto sistema involucran. La **base ancha** indica que conviene que la mayor parte de las comprobaciones sean rápidas y acotadas. A medida que subimos, se combinan más piezas: ganamos confianza en cómo colaboran, pero suele costar más ejecutar, mantener y diagnosticar cada prueba.

![Pirámide de testing: muchos unitarios, integración en el medio y pocos E2E. Cono invertido: muchos E2E y pocos unitarios.](docs/img/piramide-y-cono.svg)

- **Base — unitarios:** probá los límites de la duración con datos directos, sin levantar la aplicación.
- **Centro — integración:** comprobá que el repositorio conserva los datos al escribirlos y leerlos.
- **Cima — E2E:** reservá algunos casos para comprobar que las piezas juntas permiten crear y consultar un turno.

No hay un porcentaje obligatorio: un sistema que coordina muchos servicios y tiene poca lógica propia puede necesitar más integración. La regla práctica es **elegir el nivel más simple que pueda detectar el error que te preocupa**. Un unitario puede detectar un error de validación, pero no una incompatibilidad entre el repositorio y la base de datos.

## 7. Antipatrón del cono de helado

En el **cono de helado** de la figura, los tests E2E ocupan la mayor parte de la suite y hay pocos unitarios. Puede ocurrir cuando verificamos reglas de negocio —como duraciones cero, negativas o decimales— repitiendo siempre el recorrido completo. Cada variante obliga a levantar o preparar más piezas de las necesarias.

Si un caso E2E falla, puede haber un problema en la regla, el servidor, la base de datos o el entorno. En un unitario, el fallo está mucho más acotado. Por eso, una suite que abusa de E2E suele tardar más y dar menos pistas cuando algo falla.

**Cómo corregirlo:** mové las variantes de duración a unitarios y conservá el E2E que demuestra que el flujo completo permite reservar un turno. No reemplaces un test de integración o de sistema si lo que necesitás comprobar es precisamente la conexión entre las piezas.

## 8. Tests unitarios

Un test unitario es un pequeño programa que comprueba **un comportamiento de una unidad de software en aislamiento**. La unidad puede ser una función, un método o una parte del dominio que colabora con otras piezas en memoria. «Unitario» no significa «un solo test por archivo o por clase»: una misma función puede necesitar varios casos para describir su contrato.

En `isValidDuration`, un caso muestra que `15` minutos son válidos y otro que `0` no lo es. Ambos llaman directamente a la regla y verifican el valor devuelto. Si en cambio enviamos una solicitud al servidor, cambia el alcance: además de la regla ponemos a prueba cómo llega el dato, cómo se procesa y qué respuesta se construye.

## 9. Características de los tests unitarios

| Característica                     | Qué significa en la práctica                                                                                           |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Rápidos**                        | Podés ejecutarlos con frecuencia sin servidor, red ni base de datos real.                                              |
| **Aislados**                       | Cada test prepara su propio estado y puede ejecutarse solo o en otro orden.                                            |
| **Atómicos**                       | Cada caso documenta un comportamiento. Puede tener más de una aserción si todas verifican el mismo resultado.          |
| **Deterministas**                  | Con las mismas condiciones dan el mismo resultado. Si importa la hora, pasala como dato o controlá el reloj.           |
| **Fáciles de mantener y extender** | Verifican resultados observables en lugar de depender de detalles internos que pueden cambiar sin alterar el contrato. |
| **Legibles**                       | El nombre dice qué debería pasar y en qué condición; `rejects zero minutes` explica más que `test 2`.                  |

Una señal de alerta: si un test pasa solo cuando antes corrió otro, ambos comparten un estado que no controlan. La solución es preparar el estado de cada caso, no imponerle un orden a la suite.

## 10. Anatomía de un test unitario (AAA)

**Arrange, Act, Assert** separa lo que necesitás para ejecutar una prueba de la acción y el criterio con el que evaluás el resultado.

```mermaid
flowchart LR
    A["Arrange · Prepará los datos<br/>duración = 15"] --> B["Act · Ejecutá la regla<br/>isValidDuration(15)"]
    B --> C["Assert · Comprobá el resultado<br/>esperado: true"]
```

1. **Arrange (preparación):** elegí la entrada y, si corresponde, prepará la instancia o el estado inicial. Acá elegimos `15` porque representa una duración válida.
2. **Act (actuación):** ejecutá el comportamiento que querés evaluar. Llamamos a `isValidDuration` y guardamos el resultado.
3. **Assert (aserción):** compará el resultado con la expectativa de la regla. Si esperábamos `true` y obtenemos `false`, el test debe fallar.

En un caso corto los tres pasos podrían entrar en una línea. Separarlos al empezar te ayuda a reconocer la acción bajo prueba y a que la expectativa no quede escondida entre pasos de preparación. Vas a ver el ejemplo completo en [11.3](#113-nuestro-primer-test).

## 11. Jest, el framework de testing para JavaScript

Un framework de testing te da un entorno para definir, ejecutar y evaluar pruebas. **Jest no necesita React ni un navegador**: en esta clase lo vamos a usar para probar lógica de dominio en Node.js. Vos definís los escenarios y qué debería ocurrir; Jest los ejecuta y te muestra qué pasó cuando algo no coincide.

> [!NOTE]
> **¿De dónde viene la estructura de un test en Jest?** Jest usó originalmente un ejecutor derivado de **Jasmine 2.0**, que le daba funciones como `describe`, `it` y `beforeEach`. Aunque la sintaxis se parece a la de Mocha, esa semejanza no significa que Jest esté basado en Mocha. Desde [Jest 27](https://jestjs.io/blog/2021/05/25/jest-27), el ejecutor predeterminado es `jest-circus`, que conserva esa forma de escribir pruebas. En la [API de Jest](https://jestjs.io/docs/api#testname-fn-timeout), `it` es un alias de `test`.
>
> `describe` agrupa casos y `test` define cada caso. **AAA**, en cambio, organiza lo que escribís _dentro_ del caso: no es una regla de Jest ni una sintaxis de Jasmine.

### 11.1 Características

- **Ejecución y diagnóstico:** descubre archivos de prueba, ejecuta sus casos y reporta qué falló, incluido el valor esperado y el obtenido cuando corresponde.
- **Modo observación:** `npm run test:watch` vuelve a ejecutar las pruebas relacionadas con cambios en el repositorio Git. `npm test` ejecuta la suite una vez y termina.
- **Aserciones y dobles de prueba:** `expect` expresa lo que esperás observar; los mocks te permiten sustituir colaboradores cuando necesitás controlar su respuesta. Para una función pura como `isValidDuration` no hacen falta.
- **Cobertura y snapshots:** puede informar qué código se ejecutó y comparar un resultado serializado con una versión guardada. En esta clase vamos a usar cobertura y aserciones explícitas.

### 11.2 Instalación y configuración

Desde la raíz del proyecto de la Tarea 016, instalá las dependencias y generá la configuración:

```bash
npm init -y
npm i -D typescript@6 @types/node tsx rimraf
npx tsc --init
npm i -D jest@30 @types/jest@30 ts-jest@29.4.15 supertest @types/supertest
npx create-jest

npm pkg set \
  type=module \
  'scripts.dev=tsx watch src/app.ts' \
  'scripts.typecheck=tsc --noEmit' \
  'scripts.build=rimraf dist && tsc' \
  'scripts.start=node dist/app.js'


cat > tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2024",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "noEmitOnError": true,
    "rewriteRelativeImportExtensions": true,
    "verbatimModuleSyntax": true,
    "types": ["node"],
    "sourceMap": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
EOF

mkdir -p src
cat > src/app.ts <<'EOF'
const firstNumber = 10;
const secondNumber = 5;

console.log("Result:", firstNumber + secondNumber);
EOF

npm run dev
```

Usamos TypeScript 6 porque esta versión de `ts-jest` todavía no admite TypeScript 7. Supertest queda disponible para probar HTTP; no hace falta importarlo en los unitarios de esta clase.

**En el asistente**, elegí JavaScript para la configuración y `node` para el entorno. Dejá la cobertura automática desactivada: la vamos a pedir con su propio script. Dejá el `jest.config.mjs` generado así:

```javascript
import type { Config } from "jest";
import { createDefaultEsmPreset } from "ts-jest";

const config: Config = {
  ...createDefaultEsmPreset(),
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  clearMocks: true,
  collectCoverage: true,
  collectCoverageFrom: ["src/classes/**/*.ts", "!src/**/*.test.ts"],
  coverageDirectory: "coverage",
  coverageProvider: "v8",
};

export default config;
```

`ts-jest` transforma a CommonJS **solo para las pruebas**. El mapeo permite que Jest encuentre los `.ts` detrás de los imports relativos con `.js`. El `tsconfig.json` y el build ESM de la Tarea 016 quedan como están.

**En `package.json`**, lo correcto es agregá estos scripts para jest:

```json
{
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage"
}
```

Pero en esta última versión de Jest para Typescript deberiamos usarla de esta forma

```json
"test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
```

Agregá `coverage/` a `.gitignore`.

### 11.3 Nuestro primer test

Para practicar, en `src/domain/appointment.ts` definí esta regla: **la duración de un turno debe ser un entero positivo**.

```typescript
export function isValidDuration(minutes: number): boolean {
  return Number.isInteger(minutes) && minutes > 0;
}
```

En `tests/domain/appointment.test.ts`, escribí un caso válido y el caso límite:

```typescript
import { isValidDuration } from "../../src/domain/appointment.js";

describe("isValidDuration", () => {
  test("accepts a positive integer", () => {
    const minutes = 15; // Arrange
    const result = isValidDuration(minutes); // Act
    expect(result).toBe(true); // Assert
  });

  test("rejects zero minutes", () => {
    const minutes = 0;
    const result = isValidDuration(minutes);
    expect(result).toBe(false);
  });
});
```

Ejecutá `npm test`: Jest debe informar **una suite y dos tests aprobados**. Si informa `No tests found`, verificá que el archivo esté en `tests/` y termine en `.test.ts`.

Para ver una regresión, cambiá temporalmente `minutes > 0` por `minutes >= 0`. Volvé a ejecutar: `rejects zero minutes` debe fallar con **esperado: `false`; recibido: `true`**. El caso de `15` sigue pasando, lo que muestra por qué necesitamos más de un escenario. Restaurá la regla y volvé a correr la suite.

### 11.4 Aserciones

La aserción convierte una expectativa en una comprobación que Jest puede evaluar. En `expect(resultado).toBe(esperado)`, `expect` recibe lo que devolvió el código y `toBe` es el _matcher_ que determina cómo compararlo. Si el matcher no se cumple, Jest marca el caso como fallido.

| Matcher     | Usalo para                                                  | Ejemplo                                              |
| ----------- | ----------------------------------------------------------- | ---------------------------------------------------- |
| `toBe`      | Comparar primitivos o identidad de referencia (`Object.is`) | `expect(result).toBe(true)`                          |
| `toEqual`   | Comparar el contenido de objetos o arreglos                 | `expect({ minutes: 15 }).toEqual({ minutes: 15 })`   |
| `toContain` | Verificar que una colección contiene un valor               | `expect([15, 30]).toContain(15)`                     |
| `toThrow`   | Verificar que una función lanza un error                    | `expect(() => JSON.parse("{")).toThrow(SyntaxError)` |

Dos objetos creados por separado pueden tener las mismas propiedades y no ser la misma referencia. Por eso el ejemplo con `{ minutes: 15 }` usa `toEqual`. También podés negar un matcher con `.not`, pero para una función que promete un booleano, `toBe(false)` expresa mejor el contrato que `not.toBe(true)`: este último también aceptaría `undefined`.

### 11.5 Organización y estructura

Una **suite** reúne pruebas relacionadas. Separá los tests de `src/` y reflejá la estructura del dominio para que sea fácil encontrar qué prueba corresponde a cada archivo:

```text
proyecto/
├── src/
│   └── domain/
│       └── appointment.ts
└── tests/
    └── domain/
        └── appointment.test.ts
```

Jest reconoce sufijos como `.test.ts` y `.spec.ts` sin configurar una búsqueda especial. En la clase usamos `.test.ts`.

Dentro de un archivo, `describe` agrupa escenarios de una misma unidad o contexto. Cada `test` (o `it`, su alias) nombra un comportamiento concreto. Evitá anidar grupos si los nombres de los casos ya explican el contexto.

### 11.6 Gestión del estado: before y after

Los _hooks_ separan el **setup** (preparación de estado) del **teardown** (limpieza). Imaginá dos pruebas de una agenda en memoria: una agrega un turno y otra comprueba que la agenda recién creada está vacía. Si comparten la misma instancia, el segundo caso puede fallar según el orden. Si cada caso recibe una agenda nueva, desaparece esa dependencia.

| Hook         | Cuándo se ejecuta                     | Para qué usarlo                                                                       |
| ------------ | ------------------------------------- | ------------------------------------------------------------------------------------- |
| `beforeEach` | Antes de cada test del grupo          | Crear una agenda nueva para que ningún caso herede datos del anterior.                |
| `afterEach`  | Después de cada test del grupo        | Restaurar un reloj simulado o limpiar datos temporales que ese caso creó.             |
| `beforeAll`  | Una vez, antes de los tests del grupo | Preparar un recurso costoso, como arrancar un servidor para una suite de integración. |
| `afterAll`   | Una vez, al terminar el grupo         | Cerrar ese servidor y liberar sus recursos.                                           |

```text
beforeAll → [beforeEach → caso 1 → afterEach] → [beforeEach → caso 2 → afterEach] → afterAll
```

No uses `beforeAll` para compartir estado mutable que debería empezar de cero en cada caso. Tampoco agregues hooks por costumbre: `isValidDuration` no tiene estado y su preparación es más clara dentro de cada test.

### 11.7 Code coverage

Ejecutá `npm run test:coverage`. Jest muestra el porcentaje de código que se **ejecutó** durante la suite, con cuatro miradas:

| Columna    | Qué cuenta                                    |
| ---------- | --------------------------------------------- |
| `% Stmts`  | Sentencias ejecutadas.                        |
| `% Branch` | Caminos de las decisiones que se ejercitaron. |
| `% Funcs`  | Funciones que se llamaron al menos una vez.   |
| `% Lines`  | Líneas de código que se ejecutaron.           |

Primero mirá la fila del archivo que estás probando; luego, el total del dominio. Un módulo puede aparecer con `0 %` aunque ningún test lo importe porque configuramos `collectCoverageFrom` para incluirlo. Abrí `coverage/lcov-report/index.html` para ver el detalle; los mapas de fuente permiten ver el TypeScript original.

> [!IMPORTANT]
> **Ejecutado no significa comprobado.** Podés ver `100 %` de líneas en `appointment.ts` con solo dos casos y no detectar que la función empezó a aceptar `1.5`. De hecho, si quitás `Number.isInteger(minutes)` y dejás solo `minutes > 0`, los dos tests iniciales siguen pasando. El caso decimal agrega una comprobación real; subir un porcentaje no es el objetivo por sí solo.

## 12. Tarea 017: implementar un entorno de testing con Jest para TypeScript

**Objetivo:** incorporar Jest al mismo proyecto que entregaste en la Tarea 016, usando la configuración de esta clase como punto de partida, sin reemplazar el proyecto ni modificar su build de producción.

1. Retomá tu proyecto de la [Tarea 016](docs/README-Clase-10.md#8-tarea-016-proyecto-nodejs-configurado-con-typescript) y seguí [11.2 Instalación y configuración](#112-instalación-y-configuración).
2. Elegí una regla real de ese proyecto. Escribí tests `.test.ts` con AAA para un caso válido y un límite o caso rechazado que corresponda a esa regla.
3. Corré `npm test` y `npm run test:coverage`. En tu entrega, explicá qué escenario todavía no verifican tus tests, aunque el reporte marque las líneas como cubiertas.

### Criterios de aceptación

- [ ] `npm test` ejecuta los tests TypeScript con Jest.
- [ ] Los tests verifican una regla del proyecto sin depender de su orden de ejecución.
- [ ] `npm run test:coverage` genera el reporte y `coverage/` queda fuera del control de versiones.
- [ ] `npm run typecheck` y `npm run build` siguen funcionando para el proyecto.

## Referencias

- **Fuente principal:** Software Crafters, [_Clean JavaScript: Aprende a aplicar código limpio, SOLID y Testing_](docs/cleancodejavascript.pdf) (2020).
- Jest: [ECMAScript Modules](https://jestjs.io/docs/ecmascript-modules) · [Using Matchers](https://jestjs.io/docs/using-matchers) · [Setup and Teardown](https://jestjs.io/docs/setup-teardown) · [Configuration](https://jestjs.io/docs/configuration).

## Mentor

**Ariel Duarte** · Kopius · The Academy

<sub>[⬆ Volver al índice](#contenido)</sub>

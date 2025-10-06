# Projeto CRUD FullStack

> Este documento não foi escrito por IA!!!

O objetivo deste projeto é apresentar uma abordagem geral de uma aplicação WEB moderna. 
Foi implentado um CRUD simples, porém o código bem arquitetado. As validações de regra de negócio foram feitas no `ClienteService.java`. O `ClienteController.java` apenas recebe requisições do endpoint e encaminha ao `@Service` que devolve a resposta.
Também foi criado um tratamento de exções para retornar respostas customizadas.

O `frontend` foi feito em `Angular` e muito básico, apenas para deixar o projeto apresentável!

### Estrutura dos diretórios

```java
app
├── HELP.md
├── mvnw
├── mvnw.cmd
├── pom.xml
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com
│   │   │       └── api
│   │   │           └── app
│   │   │               ├── AppApplication.java
│   │   │               ├── config
│   │   │               │   └── CorsConfig.java
│   │   │               ├── controller
│   │   │               │   └── ClienteController.java
│   │   │               ├── exception
│   │   │               │   └── GlobalExceptionHandler.java
│   │   │               ├── model
│   │   │               │   ├── Cliente.java
│   │   │               │   └── Status.java
│   │   │               ├── repository
│   │   │               │   └── ClienteRepository.java
│   │   │               └── service
│   │   │                   └── ClienteService.java
│   │   └── resources
│   │       ├── application.properties
│   │       ├── static
│   │       └── templates
│   └── test
│       └── java
│           └── com
│               └── api
│                   └── app
│                       └── AppApplicationTests.java
└── target
    ├── classes
    │   ├── application.properties
    │   └── com
    │       └── api
    │           └── app
    │               ├── AppApplication.class
    │               ├── config
    │               │   ├── CorsConfig$1.class
    │               │   └── CorsConfig.class
    │               ├── controller
    │               │   └── ClienteController.class
    │               ├── exception
    │               │   └── GlobalExceptionHandler.class
    │               ├── model
    │               │   ├── Cliente.class
    │               │   └── Status.class
    │               ├── repository
    │               │   └── ClienteRepository.class
    │               └── service
    │                   └── ClienteService.class
    ├── generated-sources
    │   └── annotations
    ├── generated-test-sources
    │   └── test-annotations
    ├── maven-status
    │   └── maven-compiler-plugin
    │       └── compile
    │           └── default-compile
    │               ├── createdFiles.lst
    │               └── inputFiles.lst
    └── test-classes
        └── com
            └── api
                └── app
                    └── AppApplicationTests.class

```

## Tecnologias

### Backend:
- Java
- Framework Spring
    - JPA
    - Lombok
    - H2 Database
    - Web
- Banco de dados H2(Futuramente MariaDB ou Postgres)

### Frontend:

- HTML, CSS e Javascript
- Framework Angular
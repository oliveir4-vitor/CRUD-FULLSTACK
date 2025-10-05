# Projeto CRUD FullStack

> Este documento não foi escrito por IA!!!

O objetivo deste projeto é apresentar uma abordagem geral de uma aplicação WEB moderna. 
Foi implentado um CRUD simples, porém o código bem arquitetado. As validações de regra de negócio foram feitas no `ClienteService.java`. O `ClienteController.java` apenas recebe requisições do endpoint e encaminha ao `@Service` que devolve a resposta.
Também foi criado um tratamento de exções para retornar respostas customizadas.



### Estrutura dos diretórios

```java
app
    src
        main/java/com/api/app
            controller
                ClienteController.java
            exeception
                GlobalExceptionHandler.java
            model
                Cliente.java
            repository
                ClienteRepository.java
            service
                ClienteService.java
            AppApplication.java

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
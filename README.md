# README #

A showcase website for industrial products. Practicing with software development technologies: React, .NET and Docker.

## Font end technologies ##

- [Vite](https://vite.dev/guide/)
- [Chackra Templates](https://chakra-templates.vercel.app/page-sections/features)
- [React Router](https://reactrouter.com/start/library/routing)

## Запуск приложения ##

На машине должен быть установлен [Node.js](https://nodejs.org/en). Все скрипты выполняем в папке *abakus-shool-portal*

### Run site locally ###

```text
  npm install
  npm run dev
```

### Update intellisense for CSS styles ###

```text  
  npx @chakra-ui/cli typegen ./src/theme.ts
```

### Postgres database deployment ###

```text  
  docker-compose up -d
```

- User: admin
- Pwd: sa
- Port: 54321

## Run database migrations ##

Работа с миграциям происходит через EF-консоль.

```text
  // Установка EF-консоли
  dotnet tool install --global dotnet-ef
```

Команды миграции выполняем в папке heneng-api. Перед созданием миграции надо убрать комментарий с метода OnConfiguring в классе HenengDbContext.

```text
  // Создание миграции
  dotnet ef migrations add Initial --project Heneng.Repository
```

Для применения миграции к базе достаточно запустить сервис. Но можно в через EF-консоль.

```text
  // Применение миграции в БД
  dotnet ef database update --project Heneng.Repository
```

## Beget cloud deployment ##

1. Проверить docker-compose

    ```text
    docker-compose config
    ```

1. Обновить секреты
    Загрузить файл .env в папку .build

1. Собрать Docker Image
    Зайти в папку .build и выполнить команды

    ```text
    docker-compose build heneng_api
    docker-compose build heneng_portal
    ```

1. Сознать images в локальный файл

  ```text
  docker save -o heneng_api.tar heneng_api
  docker save -o heneng_site.tar heneng_site
  ```

1. Перенести файл на PROD и развернуть в Docker

  ```text
  docker load < heneng_api.tar
  docker load < heneng_site.tar
  ```

1. Запустить Docker container  
    Скопировать в папку .build/secrets все необходимое
    Скопировать на PROD файлы .env и docker-compose.yml

    ```text
    docker-compose up -d heneng_api
    docker-compose up -d heneng_site
    ```

## Import products list ##

1. Запустить локально утилиту Heneng.Import из проекта heneng-api. Перед запуском поправить database connection string. После выполнения утилиты в БД будут добавлены данные о товарах. На диске будут сохранены картинки товаров.

1. Создать папки cards и original внутри Docker Volume "heneng_images". Скопировать картинки товаров в созданные папки.

## Links ##

[Развертывание Postgres в Docker](https://www.docker.com/blog/how-to-use-the-postgres-docker-official-image/)  
[Конфигурирование Postgres в Docker](https://github.com/docker-library/docs/blob/master/postgres/README.md)  
[Конфигурирование Secrets в Docker Compose](https://docs.docker.com/compose/use-secrets/)
[React in Docker](https://www.docker.com/blog/how-to-dockerize-react-app/)
[Docker volumes](https://docs.docker.com/reference/compose-file/volumes/#external)
[Docker secrets](https://docs.docker.com/compose/how-tos/use-secrets/)
[Docker NGINX](https://github.com/docker/awesome-compose/blob/master/react-nginx/.nginx/nginx.conf)
[React under NGINX](https://medium.com/@prateekpareekvyas/deploying-your-react-app-on-an-nginx-server-a-step-by-step-guide-71dd9e0533a5)

Framework - strong opinions and guidance in terms of structure and tooling. Scoped to problem space.
Library - набор инструментов
Scope влияет на хватает ли инструментов быть framework

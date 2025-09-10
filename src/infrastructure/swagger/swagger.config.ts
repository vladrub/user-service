import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('User Service Api Doc')
  .setVersion('1.0')
  .addServer('http://localhost:3000/', 'Local environment')
  .addGlobalParameters({
    in: 'header',
    name: 'X-Forwarded-For',
    required: true,
    example: '0.0.0.1',
    description:
      'IP адрес/а  пользователя. Может быть передан как один IP, так и несколько (через ", "). Если передано несколько IP - 1 из них IP пользователя',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'X-Trace-Id',
    required: true,
    example: '4d02a409-0ed1-476c-a3f1-2859f4c238da',
    description: 'id запроса, уникальный для каждого запроса к АПИ',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'X-User-DeviceId',
    required: true,
    example: '4d02a409-0ed1-476c-a3f1-2859f4c238da',
    description: 'Уникальный ID приложения',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'X-User-Platform',
    required: true,
    schema: {
      enum: ['web', 'web-mobile', 'ios', 'android', 'huawei'],
    },
    style: 'deepObject',
    description: 'платформа пользователя',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'X-Source',
    required: true,
    example: 'App',
    description: 'название приложение которое делает запрос',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'X-App-Version',
    required: true,
    example: 'X.X.X-ServiceName',
    description: 'версия приложения которое делает запрос',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'Content-type',
    required: false,
    example: 'application/json',
    description: 'тип передаваемого сообщения',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'Accept-Language',
    required: false,
    example: 'ru,en-US;q=0.9,en;q=0.8',
  })
  .addGlobalParameters({
    in: 'header',
    name: 'X-Locale',
    required: false,
    schema: {
      enum: ['ru', 'en'],
    },
    description: 'локаль',
  })
  // .addGlobalParameters({
  //   in: 'header',
  //   name: 'X-Api-Version',
  //   required: false,
  //   example: '1',
  //   description:
  //     'версия запрашиваемого апи, если не указано возвращается последняя',
  // })
  .build();

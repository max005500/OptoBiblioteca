import { registerAs } from '@nestjs/config';

export default registerAs('config', () => {
  return {
    jwtKey:  process.env.JWT_KEY,
    database: {
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? "5437",10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    },
  };
});

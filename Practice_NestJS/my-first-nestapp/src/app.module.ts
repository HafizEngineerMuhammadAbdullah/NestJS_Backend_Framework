import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserController } from './user/user.controller.js';
import { ProductService } from './product/product.service.js';
import { ProductController } from './product/product.controller.js';
import { EmployeeModule } from './employee/employee.module.js';
import { CategoryModule } from './category/category.module.js';
import { StudentModule } from './student/student.module.js';
import { CustomerModule } from './customer/customer.module.js';
import { UsernameController } from './username/username.controller.js';
import { UserRolesController } from './user-roles/user-roles.controller.js';
import { ExceptionController } from './exception/exception.controller.js';
import { LoggerMiddleware } from './middlewares/logger/logger.middleware.js';
import { DatabaseController } from './database/database.controller.js';
import { DatabaseService } from './database/database.service.js';
import { ConfigModule } from '@nestjs/config';
import { EvService } from './ev/ev.service.js';
import { EvController } from './ev/ev.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MystudentService } from './mystudent/mystudent.service.js';
import { MystudentController } from './mystudent/mystudent.controller.js';
import { MystudentModule } from './mystudent/mystudent.module.js';
import { MyuserModule } from './myuser/myuser.module.js';
import { BusinessModule } from './business/business.module.js';
import { MyproductModule } from './myproduct/myproduct.module.js';
import { LibraryModule } from './library/library.module.js';
import { ProjectModule } from './project/project.module.js';

// Parent/Root Module that serves as the entry point for the application. It imports other modules, controllers, and providers to create a cohesive application structure.
@Module({
  imports: [EmployeeModule, CategoryModule, StudentModule, CustomerModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    MystudentModule,
    MyuserModule,
    BusinessModule,
    MyproductModule,
    LibraryModule,
    ProjectModule],
  controllers: [AppController, UserController, ProductController, UsernameController, UserRolesController, ExceptionController, DatabaseController, EvController],
  providers: [AppService, ProductService, DatabaseService, EvService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}

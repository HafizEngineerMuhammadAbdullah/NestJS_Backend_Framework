import { Injectable, OnModuleInit, OnApplicationShutdown } from '@nestjs/common';

@Injectable()
export class DatabaseService {
    private isConnected = false;
    // When service loads/start/initialize ,it automatically triggers(calls)
    onModuleInit() {
        this.isConnected = true;
        console.log("Database Connected!");
    }
    
    
    onApplicationShutdown(signal: string){
        this.isConnected = false;
        console.log(`Database Disconnected due to app shutdown. Signal ${signal}!`);
    }

    
    // status
    getStatus(){
       return this.isConnected ? 'Connected' : 'Disconnected'; 
    }
}



// `onModuleInit` and `onApplicationShutdown` are lifecycle hooks from **NestJS**.

// They implement interfaces exported by `@nestjs/common`:

// ```ts
// import { Injectable, OnModuleInit, OnApplicationShutdown } from '@nestjs/common';

// @Injectable()
// export class DatabaseService
//   implements OnModuleInit, OnApplicationShutdown
// {
//   onModuleInit() {
//     console.log('Module initialized');
//   }

//   onApplicationShutdown(signal?: string) {
//     console.log('Application shutting down:', signal);
//   }
// }
// ```

// The method names themselves do not need to be imported. If you only use the methods as plain object methods, imports of `OnModuleInit` and `OnApplicationShutdown` are optional.
import { Controller, Get } from '@nestjs/common';

// Base Route: /user
@Controller('user') // Decorator to define the route prefix for this controller
export class UserController {
   @Get() // Decorator to define a GET endpoint
    getUser(): string {
        return 'This is the user endpoint!Ok'; // Return a simple string response
    }
}

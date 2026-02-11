import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { WaitListModule } from './waitlist/waitList.module';
import { join } from 'path/win32';


@Module({
  imports: [
    
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      formatError: (formattedError, error) => {
       
        let a:any =formattedError?.extensions?.originalError;
        
        if (formattedError.extensions?.code) {
          return {
            message:formattedError.message,
            extensions: {
              code: formattedError?.extensions?.code,
              originalError: (a ? { message: a.message, statusCode: a.statusCode} : {}) 
            },
          };
        }        
        delete formattedError?.extensions?.stacktrace; 
        return formattedError;
      },
      debug: false,
      playground: true,
    }),
    WaitListModule
  ],
  
})
export class AppModule {}

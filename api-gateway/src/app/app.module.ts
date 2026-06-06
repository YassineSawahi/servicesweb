import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloGatewayDriver, ApolloGatewayDriverConfig } from '@nestjs/apollo';
import { IntrospectAndCompose, RemoteGraphQLDataSource } from '@apollo/gateway';
import { AppController } from './app.controller';
import { AppService } from './app.service';

function buildAuthContext({ req }: { req: any }) {
  const token = req?.headers?.authorization || '';
  return { authToken: token };
}

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloGatewayDriverConfig>({
      driver: ApolloGatewayDriver,
      gateway: {
        supergraphSdl: new IntrospectAndCompose({
          subgraphs: [
            { name: 'vehicle', url: process.env.VEHICLE_SERVICE_URL || 'http://localhost:3001/graphql' },
            { name: 'traffic', url: process.env.TRAFFIC_SERVICE_URL || 'http://localhost:3002/graphql' },
            { name: 'incident', url: process.env.INCIDENT_SERVICE_URL || 'http://localhost:3003/graphql' },
            { name: 'notification', url: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3004/graphql' },
          ],
        }),
        buildService({ url }) {
          return new RemoteGraphQLDataSource({
            url,
            willSendRequest({ request, context }: any) {
              request.http?.headers.set('authorization', context?.authToken || '');
            },
          });
        },
      },
      server: {
        context: buildAuthContext,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

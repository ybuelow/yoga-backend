## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

# About the application

This microservice is a template for future microservices

## Running unit tests

-   Run `npm run test` to execute the unit tests via [jest](https://jestjs.io/).
-   Run `npm run test:watch` to execute tests in watch mode.
-   Run `npm run test:cov` to execute tests in coverage mode.
-   Run `npm run test:debug` to execute tests in debug mode.

## Running linters

-   Run `npm run eslint` to execute eslint.
-   Run `npm run prettier:c` to execute prettier check.
-   Run `npm run prettier:w` to execute prettier write.
-   Run `npm run lint` to execute all linter at the same time.

## Communications

This template has three ways of communication with the client application:

-   `websocket`
-   `MQTT`
-   `API`

This application also has a MySQL connection where the data is stored.
## MQTT

Currently this template has mqtt connection. If you would like to remove this just remove the followings:
- [mqttMock](./src/test/mqttMock.ts)
- [mqtt.service](./src/mqtt.service.ts)

from [package.json](./package.json):
- avsc
- mqtt

## Socket

Currently this template has socket connection with authorization. For authorization example for socket please see: [pois-messenger-backend](https://github.com/FELAManagementAG/pois-messenger-backend).
If you would like to remove this just remove the followings:
- [socket.gateway](./src/socket.gateway.ts)
- [socket authorization](./src/authorizationGateway/)

from [package.json](./package.json):
- @nestjs/platform-socket.io
- socket.io

from [appModule](./src/app.module.ts):
- remove AuthorizationGatewayModule

## API

Currently this template has api authorization. For authorization example for socket please see: [pois-messenger-backend](./src/authorizationAPI/authorization.api.ts).
If you would like to remove this functionality just remove the followings:
- [socket authorization](./src/authorizationAPI/)

from [appModule](./src/app.module.ts):
- remove AuthorizationAPIModule

## Tests

Currently there are no tests in this template for a clean start. But if you would like to add tests the current configured test runner is jest. Before adding any tests please see the [pois-messenger-backend](./src/authorizationAPI/authorization.api.ts) as an example.

## Folder structure

You should follow the folder architecture of [pois-messenger-backend](https://github.com/FELAManagementAG/pois-messenger-backend)

You can find all of the prettier and eslint configurations in the [config](./config/) folder.

## Coding rules

I mostly used [clean code](https://github.com/labs42io/clean-code-typescript#table-of-contents) rules.

## Setup proxy

If you want to set up a proxy configuration please pay attention to the following rule:
 - [Pois-central-frontend proxy configuration](https://github.com/FELAManagementAG/pois-central-frontend/blob/697214770d6a3f0b35fcb3a150269870f8d301e8/proxy.conf.json) has an /msg-handshake path, this path port and the backend port should be equivalent.
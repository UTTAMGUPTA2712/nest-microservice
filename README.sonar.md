# Running Sonarqube QC analysis locally

#### 1. Create Sonarqube local server

    docker compose -f docker-compose.sonar.yaml up

#### 2. Configure a new project in Sonarqube 

You can follow [this guide](https://medium.com/@denis.verkhovsky/sonarqube-with-docker-compose-complete-tutorial-2aaa8d0771d4), so that you can locally analyze your project.

In the final step copy the generated **token** and **save it** somewhere to not loose it.

#### 3. Make sure you have previously executed Jest test cases 
In your NestJS application, run `npm run test:coverage`.

#### 4. Run Sonar Scanner

Take a look to [sonar-project.properties](./sonar-project.properties) file.

    docker run --rm -it -v ${PWD}:/app --network sonarqube-network sonarsource/sonar-scanner-cli sh

    cd /app

    sonar-scanner \
      -Dsonar.host.url=http://sonarqube:9000 \
      -Dsonar.login=<your-sonar-project-token> \
      -Dsonar.qualitygate.wait=true

You can then review the view details of the QC analyis on http://localhost:9001/dashboard?id=reinstatement.responsibles.

#### Resources

 - [SonarQube Test coverage and execution](https://docs.sonarsource.com/sonarqube/8.9/analyzing-source-code/test-coverage-and-execution/)
 - [SonarQube JavaScript/TypeScript test coverage](https://docs.sonarsource.com/sonarqube/latest/analyzing-source-code/test-coverage/javascript-typescript-test-coverage/)

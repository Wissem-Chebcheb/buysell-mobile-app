// config the environment
//configDotenv();
const scanner = require('sonarqube-scanner')
// The URL of the SonarQube server. Defaults to http://localhost:9000
const serverUrl = process.env.SONARQUBE_URL

// The token used to connect to the SonarQube/SonarCloud server. Empty by default.
const token = process.env.SONARQUBE_TOKEN

// projectKey must be unique in a given SonarQube instance
const projectKey = process.env.SONARQUBE_PROJECTKEY

// options Map (optional) Used to pass extra parameters for the analysis.
// See the [official documentation](https://docs.sonarqube.org/latest/analysis/analysis-parameters/) for more details.
const options = {
  'sonar.projectKey': projectKey,

  // projectName - defaults to project key
  'sonar.projectName': projectKey,

  // Path is relative to the sonar-project.properties file. Defaults to .
  'sonar.sources': '.',
  'sonar.exclusions': 'node_modules,android,ios',
  'sonar.issue.ignore.multicriteria': 'e1,e2,e3,e4,e5,e6,e7',
  'sonar.issue.ignore.multicriteria.e1.ruleKey': 'typescript:S3776',
  'sonar.issue.ignore.multicriteria.e1.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e2.ruleKey': 'javascript:S6479',
  'sonar.issue.ignore.multicriteria.e2.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e3.ruleKey': 'typescript:S6478',
  'sonar.issue.ignore.multicriteria.e3.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e4.ruleKey': 'typescript:S6606',
  'sonar.issue.ignore.multicriteria.e4.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e5.ruleKey': 'typescript:S6479',
  'sonar.issue.ignore.multicriteria.e5.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e6.ruleKey': 'typescript:S125',
  'sonar.issue.ignore.multicriteria.e6.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e7.ruleKey': 'typescript:S6754',
  'sonar.issue.ignore.multicriteria.e7.resourceKey': '**/*',
  'sonar.issue.ignore.multicriteria.e8.resourceKey': 'typescript:S6759',
  'sonar.issue.ignore.multicriteria.e9.resourceKey': 'typescript:S3863',
  'sonar.language': 'ts',

  'sonar.typescript.lcov.reportPaths': 'coverage/lcov.info', // Update this line

  // Encoding of the source code. Default is default system encoding
  'sonar.sourceEncoding': 'UTF-8',
}

// parameters for sonarqube-scanner
const params = {
  serverUrl,
  token,
  options,
}

const sonarScanner = async () => {
  if (!serverUrl) {
    return
  }

  // Function Callback (the execution of the analysis is asynchronous).
  const callback = (err, result) => {
    // Change the callback signature
    if (err) {
      return
    }
  }

  scanner(params, callback)
}

sonarScanner().catch((err) => {})

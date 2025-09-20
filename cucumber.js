module.exports = {
  default: {
    require: ["./tests/steps/*.js"],
    format: ["progress", "html:reports/cucumber-report.html"],
    publishQuiet: true,
    paths: ["./tests/features/*.feature"],
    timeout: 60000
  }
};

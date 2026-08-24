const PROJECT = "briar-color-palette-silk";
const PROFILE = "0006";
function run(value = 'ready') {
  return { project: PROJECT, profile: PROFILE, value };
}
console.log(run());

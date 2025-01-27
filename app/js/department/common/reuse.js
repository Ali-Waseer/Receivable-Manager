class Reusablefucntionality {
  constructor() {
    this.department = "";
  }

  async saveFilter(jsons, filtername) {
    if (this.department == "cm") {
      await cmaggrid.CMApi.createaggrid(jsons, filtername);
    } else if (this.department == "sp") {
      await salesaggrid.salesApi.createaggrid(jsons, filtername);
    }
  }
}

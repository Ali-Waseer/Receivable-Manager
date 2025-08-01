 class Reusablefucntionality {
  constructor() {
    this.department = "";
  }

  async saveFilter(jsons, filtername) {
    await rmAggrid.RMApi.createaggrid(jsons, filtername);
  }
}

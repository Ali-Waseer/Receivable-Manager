 class customFilterAggridCount {
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count++;
  }

  getCount(rowdata = [], filters = {}) {
    let count = 0;

    if (filters == null) {
      return rowdata.length;
    }
    rowdata.forEach((row) => {
      var match = [];
      for (const key in filters) {
        if (filters.hasOwnProperty(key)) {
          const filter = filters[key];
          if (filter.filterType === "text" && filter.type === "contains") {
            if (
              row[key] &&
              row[key].toLowerCase().includes(filter.filter.toLowerCase())
            ) {
              match.push(true);
            } else {
              match.push(false);
            }
          }

          if (
            filter.filterType === "set" &&
            row[key] &&
            Array.isArray(filter.values)
          ) {
            let match1 = filter.values.some((value) => {
              let st = row[key].toLowerCase().includes(value.toLowerCase());

              return st;
            });
            if (match1) {
              match.push(true);
            } else {
              match.push(false);
            }
          } else {
            if (filter.filterType === "set") {
              match.push(false);
            }
          }
        }
      }
      if (match.every((value) => value === true) && match.length > 0) {
        count++;
      }
    });
    return count;
  }
}

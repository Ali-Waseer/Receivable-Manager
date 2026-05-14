//  class customFilterAggridCount {
//   constructor() {
//     this.count = 0;
//   }
//   increment() {
//     this.count++;
//   }

//   getCount(rowdata = [], filters = {}) {
//     let count = 0;

//     if (filters == null) {
//       return rowdata.length;
//     }
//     rowdata.forEach((row) => {
//       var match = [];
//       for (const key in filters) {
//         if (filters.hasOwnProperty(key)) {
//           const filter = filters[key];
//           if (filter.filterType === "text" && filter.type === "contains") {
//             if (
//               row[key] &&
//               row[key].toLowerCase().includes(filter.filter.toLowerCase())
//             ) {
//               match.push(true);
//             } else {
//               match.push(false);
//             }
//           }

//           if (
//             filter.filterType === "set" &&
//             row[key] &&
//             Array.isArray(filter.values)
//           ) {
//             let match1 = filter.values.some((value) => {
//               let st = row[key].toLowerCase().includes(value.toLowerCase());

//               return st;
//             });
//             if (match1) {
//               match.push(true);
//             } else {
//               match.push(false);
//             }
//           } else {
//             if (filter.filterType === "set") {
//               match.push(false);
//             }
//           }
//         }
//       }
//       if (match.every((value) => value === true) && match.length > 0) {
//         count++;
//       }
//     });
//     return count;
//   }
// }


class customFilterAggridCount {
  getCount(rowdata = [], filters = {}) {
    if (!filters || Object.keys(filters).length === 0) return rowdata.length;
    return rowdata.filter((row) => {
      return Object.entries(filters).every(([columnKey, filterConfig]) => {
        return this.evaluateFilter(row[columnKey], filterConfig);
      });
    }).length;
  }
 
  isBlank(value) {
    if (value === null || value === undefined) return true;
    const str = String(value).trim().toLowerCase();
    return (
      str === "" ||
      str === "null" ||
      str === "undefined" ||
      str === "n/a" ||
      str === "na" ||
      str === "invalid number"
    );
  }
 
  filterIncludesBlanks(values) {
    return values.some(v => v === null || v === undefined || String(v).trim() === "");
  }
 
  parseAgDate(dateStr) {
    if (!dateStr) return null;
    const datePart = String(dateStr).trim().split(" ")[0].split("T")[0];
    const ts = new Date(datePart).getTime();
    return isNaN(ts) ? null : ts;
  }
 
  parseCellDate(value) {
    if (this.isBlank(value)) return null;
    if (value instanceof Date) return new Date(value.toDateString()).getTime();
 
    const str = String(value).trim();
 
    // Unix ms (13 digits)
    if (/^\d{13}$/.test(str)) {
      const d = new Date(parseInt(str));
      return isNaN(d.getTime()) ? null : new Date(d.toDateString()).getTime();
    }
 
    // Unix seconds (10 digits)
    if (/^\d{10}$/.test(str)) {
      const d = new Date(parseInt(str) * 1000);
      return isNaN(d.getTime()) ? null : new Date(d.toDateString()).getTime();
    }
 
    // ISO or space-separated string
    const datePart = str.split("T")[0].split(" ")[0];
    const ts = new Date(datePart).getTime();
    return isNaN(ts) ? null : ts;
  }
 
  evaluateFilter(value, config) {
    // 1. Multi-condition (OR/AND)
    if (config.conditions) {
      const results = config.conditions.map(cond => this.evaluateFilter(value, cond));
      return config.operator === "OR" ? results.some(r => r) : results.every(r => r);
    }
 
    // 2. Blank / NotBlank
    if (config.type === "blank")    return this.isBlank(value);
    if (config.type === "notBlank") return !this.isBlank(value);
 
    // 3. Text Filters
    if (config.filterType === "text") {
      const val        = String(value || "").toLowerCase();
      const filterText = String(config.filter || "").toLowerCase();
      switch (config.type) {
        case "contains":    return val.includes(filterText);
        case "notContains": return !val.includes(filterText);
        case "equals":      return val === filterText;
        case "notEqual":    return val !== filterText;
        case "startsWith":  return val.startsWith(filterText);
        case "endsWith":    return val.endsWith(filterText);
        default:            return true;
      }
    }
 
    // 4. Date Filters
    if (config.filterType === "date") {
      const cellValue = this.parseCellDate(value);
      if (cellValue === null) return false;
 
      const filterValue = this.parseAgDate(config.dateFrom);
      const filterTo    = this.parseAgDate(config.dateTo);
 
      if (filterValue === null && config.type !== "inRange") return true;
 
      switch (config.type) {
        case "equals":             return cellValue === filterValue;
        case "notEqual":           return cellValue !== filterValue;
        case "greaterThan":        return cellValue > filterValue;
        case "greaterThanOrEqual": return cellValue >= filterValue;
        case "lessThan":           return cellValue < filterValue;
        case "lessThanOrEqual":    return cellValue <= filterValue;
        case "inRange":            return filterValue !== null && filterTo !== null
&& cellValue >= filterValue && cellValue <= filterTo;
        default: return true;
      }
    }
 
    // 5. Number Filters
    if (config.filterType === "number") {
      const cellValue = parseFloat(value);
      if (isNaN(cellValue)) return false;
 
      const filterValue = config.filter;
      const filterTo    = config.filterTo;
 
      switch (config.type) {
        case "equals":             return cellValue === filterValue;
        case "notEqual":           return cellValue !== filterValue;
        case "greaterThan":        return cellValue > filterValue;
        case "greaterThanOrEqual": return cellValue >= filterValue;
        case "lessThan":           return cellValue < filterValue;
        case "lessThanOrEqual":    return cellValue <= filterValue;
        case "inRange":            return cellValue >= filterValue && cellValue <= filterTo;
        default: return true;
      }
    }
 
    // 6. Set Filters
    if (config.filterType === "set") {
      if (!Array.isArray(config.values)) return true;
 
      const includesBlanks       = this.filterIncludesBlanks(config.values);
      const nonBlankFilterValues = config.values
        .filter(v => !this.filterIncludesBlanks([v]))
        .map(v => String(v).toLowerCase());
 
      // Only blanks selected
      if (includesBlanks && nonBlankFilterValues.length === 0) {
        return this.isBlank(value);
      }
 
      // Blanks + real values
      if (includesBlanks && nonBlankFilterValues.length > 0) {
        return this.isBlank(value) || nonBlankFilterValues.includes(String(value).toLowerCase());
      }
 
      // Only real values
      return nonBlankFilterValues.includes(String(value).toLowerCase());
    }
 
    return true;
  }
}
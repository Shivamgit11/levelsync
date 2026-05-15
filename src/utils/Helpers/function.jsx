export function generateYearOptions() {
    const startYear = 2000;
    const endYear = 2039; // 2000 + 40 years
  
    const options = Array.from({ length: endYear - startYear + 1 }, (_, index) => {
      const year = startYear + index;
      const daysInYear = isLeapYear(year) ? 366 : 365;
      
      return {
        id: index + 1,
        name: year.toString(),
        days: daysInYear,
      };
    });
  
    return options;
  }
  
  export function isLeapYear(year) {
    // Logic to determine if a year is a leap year
    // You may need to customize this based on the specific rules
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }
import { Employee, EmployeeStatistics } from "./EmployeeStatistics";

const teamAlpha: Employee[] = [
  { name: "Kiss Péter", age: 30, salary: 400000 },
  { name: "Nagy Anna", age: 25, salary: 600000 },
  { name: "Szabó Gábor", age: 40, salary: 800000 },
];

const teamBeta: Employee[] = [
  { name: "Horváth Éva", age: 50, salary: 1200000 },
  { name: "Kovács Béla", age: 22, salary: 300000 },
];

const singleEmployee: Employee[] = [{ name: "Tóth Mária", age: 35, salary: 750000 }];

describe("EmployeeStatistics – konstruktor hibakezelés", () => {
  test("null lista esetén kivételt dob", () => {
    expect(() => new EmployeeStatistics(null as unknown as Employee[])).toThrow(
      "A dolgozók megadása kötelező"
    );
  });

  test("undefined lista esetén kivételt dob", () => {
    expect(() => new EmployeeStatistics(undefined as unknown as Employee[])).toThrow(
      "A dolgozók megadása kötelező"
    );
  });
});

describe("EmployeeStatistics – üres lista hibakezelés", () => {
  let stats: EmployeeStatistics;

  beforeEach(() => {
    stats = new EmployeeStatistics([]);
  });

  test("getAverageSalary() kivételt dob üres listán", () => {
    expect(() => stats.getAverageSalary()).toThrow("Nincsenek dolgozók az adatbázisban");
  });

  test("getMaxSalary() kivételt dob üres listán", () => {
    expect(() => stats.getMaxSalary()).toThrow("Nincsenek dolgozók az adatbázisban");
  });

  test("getMinSalary() kivételt dob üres listán", () => {
    expect(() => stats.getMinSalary()).toThrow("Nincsenek dolgozók az adatbázisban");
  });

  test("getAverageAge() kivételt dob üres listán", () => {
    expect(() => stats.getAverageAge()).toThrow("Nincsenek dolgozók az adatbázisban");
  });

  test("getHighestPaidEmployee() kivételt dob üres listán", () => {
    expect(() => stats.getHighestPaidEmployee()).toThrow("Nincsenek dolgozók az adatbázisban");
  });
});

describe("getAverageSalary()", () => {
  test("háromfős csapat átlagfizetése helyes", () => {
    const stats = new EmployeeStatistics(teamAlpha);
    expect(stats.getAverageSalary()).toBeCloseTo((400000 + 600000 + 800000) / 3);
  });

  test("kétfős csapat átlagfizetése helyes", () => {
    const stats = new EmployeeStatistics(teamBeta);
    expect(stats.getAverageSalary()).toBeCloseTo((1200000 + 300000) / 2);
  });

  test("egyfős lista esetén az átlagfizetés egyenlő a fizetéssel", () => {
    const stats = new EmployeeStatistics(singleEmployee);
    expect(stats.getAverageSalary()).toBe(750000);
  });
});

describe("getMaxSalary()", () => {
  test("háromfős csapatban a legmagasabb fizetés helyes", () => {
    const stats = new EmployeeStatistics(teamAlpha);
    expect(stats.getMaxSalary()).toBe(800000);
  });

  test("kétfős csapatban a legmagasabb fizetés helyes", () => {
    const stats = new EmployeeStatistics(teamBeta);
    expect(stats.getMaxSalary()).toBe(1200000);
  });

  test("egyfős lista esetén a maximum a dolgozó fizetése", () => {
    const stats = new EmployeeStatistics(singleEmployee);
    expect(stats.getMaxSalary()).toBe(750000);
  });
});

describe("getMinSalary()", () => {
  test("háromfős csapatban a legalacsonyabb fizetés helyes", () => {
    const stats = new EmployeeStatistics(teamAlpha);
    expect(stats.getMinSalary()).toBe(400000);
  });

  test("kétfős csapatban a legalacsonyabb fizetés helyes", () => {
    const stats = new EmployeeStatistics(teamBeta);
    expect(stats.getMinSalary()).toBe(300000);
  });

  test("egyfős lista esetén a minimum a dolgozó fizetése", () => {
    const stats = new EmployeeStatistics(singleEmployee);
    expect(stats.getMinSalary()).toBe(750000);
  });
});

describe("getAverageAge()", () => {
  test("háromfős csapat átlagéletkora helyes", () => {
    const stats = new EmployeeStatistics(teamAlpha);
    expect(stats.getAverageAge()).toBeCloseTo((30 + 25 + 40) / 3);
  });

  test("kétfős csapat átlagéletkora helyes", () => {
    const stats = new EmployeeStatistics(teamBeta);
    expect(stats.getAverageAge()).toBeCloseTo((50 + 22) / 2);
  });

  test("egyfős lista esetén az átlagéletkor egyenlő a korral", () => {
    const stats = new EmployeeStatistics(singleEmployee);
    expect(stats.getAverageAge()).toBe(35);
  });
});

describe("getHighestPaidEmployee()", () => {
  test("háromfős csapatban a legjobban fizetett neve helyes", () => {
    const stats = new EmployeeStatistics(teamAlpha);
    expect(stats.getHighestPaidEmployee()).toBe("Szabó Gábor");
  });

  test("kétfős csapatban a legjobban fizetett neve helyes", () => {
    const stats = new EmployeeStatistics(teamBeta);
    expect(stats.getHighestPaidEmployee()).toBe("Horváth Éva");
  });

  test("egyfős lista esetén az egyetlen dolgozó neve kerül vissza", () => {
    const stats = new EmployeeStatistics(singleEmployee);
    expect(stats.getHighestPaidEmployee()).toBe("Tóth Mária");
  });
});

export interface Employee {
  name: string;
  age: number;
  salary: number;
}

export class EmployeeStatistics {
  private employees: Employee[];

  constructor(employees: Employee[]) {
    if (employees === null || employees === undefined) {
      throw new Error("A dolgozók megadása kötelező");
    }
    this.employees = employees;
  }

  private requireNonEmpty(): void {
    if (this.employees.length === 0) {
      throw new Error("Nincsenek dolgozók az adatbázisban");
    }
  }

  getAverageSalary(): number {
    this.requireNonEmpty();
    return this.employees.reduce((sum, e) => sum + e.salary, 0) / this.employees.length;
  }

  getMaxSalary(): number {
    this.requireNonEmpty();
    return Math.max(...this.employees.map((e) => e.salary));
  }

  getMinSalary(): number {
    this.requireNonEmpty();
    return Math.min(...this.employees.map((e) => e.salary));
  }

  getAverageAge(): number {
    this.requireNonEmpty();
    return this.employees.reduce((sum, e) => sum + e.age, 0) / this.employees.length;
  }

  getHighestPaidEmployee(): string {
    this.requireNonEmpty();
    return this.employees.reduce((best, e) => (e.salary > best.salary ? e : best)).name;
  }
}

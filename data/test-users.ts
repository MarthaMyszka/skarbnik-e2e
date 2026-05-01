// Dane testowe użytkowników.
// Odpowiednik Twojego XML z danymi testowymi z Selenium/C#.
// Zamiast XML — TypeScript: pełne podpowiedzi IntelliSense, brak literówek w tagach.

export interface Student {
  firstName: string;
  lastName: string;
  parentEmail: string;
  parentName: string;
  parentPhone: string;
}

export interface TestAdmin {
  email: string;
  displayName: string;
}

// Konto admina (Martha) — email musi pasować do users/{uid}.isAdmin === true w Firebase test
export const testAdmin: TestAdmin = {
  email: 'martha.test@gmail.com',
  displayName: 'Martha Test',
};

// Rodzic z istniejącym, zatwierdzonym kontem
export const approvedParent: Student = {
  firstName: 'Jan',
  lastName: 'Testowy',
  parentEmail: 'jan.testowy@gmail.com',
  parentName: 'Anna Testowa',
  parentPhone: '600000001',
};

// Nowy rodzic — nie ma jeszcze konta, będzie składał wniosek
export const newParent: Student = {
  firstName: 'Zofia',
  lastName: 'Nowak',
  parentEmail: 'zofia.nowak.test@gmail.com',
  parentName: 'Katarzyna Nowak',
  parentPhone: '600000002',
};

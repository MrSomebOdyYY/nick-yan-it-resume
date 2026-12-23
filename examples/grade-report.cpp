// Nick Yan | Grade lookup
// Original calculation and lookup functions with a fixed test case for the portfolio.
#include <iomanip>
#include <iostream>
const int MAX_TESTS = 10;

void AverageScores(const double scores[][MAX_TESTS],
    int numStudents, int numTests, double avgs[])
{
    for (int s = 0; s < numStudents; s++)
    {
        double sum = 0;

        for (int t = 0; t < numTests; t++)
            sum += scores[s][t];

        avgs[s] = sum / numTests;
    }
}

void AssignLetterGrades(const double avgs[], int numStudents, char grades[])
{
    for (int i = 0; i < numStudents; i++)
    {
        if (avgs[i] >= 85) grades[i] = 'A';
        else if (avgs[i] >= 75) grades[i] = 'B';
        else if (avgs[i] >= 65) grades[i] = 'C';
        else if (avgs[i] >= 55) grades[i] = 'D';
        else grades[i] = 'F';
    }
}

int SearchStudentID(const int ids[], int numStudents, int key)
{
    for (int i = 0; i < numStudents; i++)
        if (ids[i] == key)
            return i;

    return -1;
}

int main()
{
    const int ids[] = {42, 57};
    const double scores[][MAX_TESTS] = {{80, 90}, {60, 70}};
    double averages[2];
    char grades[2];
    AverageScores(scores, 2, 2, averages);
    AssignLetterGrades(averages, 2, grades);
    const int row = SearchStudentID(ids, 2, 57);
    if (row < 0) return 1;
    std::cout << std::fixed << std::setprecision(2)
              << averages[row] << " " << grades[row] << '\n';
    return averages[row] == 65 && grades[row] == 'C' ? 0 : 1;
}

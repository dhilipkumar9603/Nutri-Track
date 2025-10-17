# core/utils.py
def calculate_health_index(student, total_calories):
    """
    Simple logic:
    - Calculate BMI from height and weight.
    - Ideal BMI range: 18.5–24.9.
    - Ideal calories ~ 2000/day.
    - Start from 100 and reduce based on deviation.
    """

    if not student.height_cm or not student.weight_kg:
        return 100  # no data, default

    height_m = student.height_cm / 100
    bmi = student.weight_kg / (height_m ** 2)

    # Start index at 100
    index = 100

    # Decrease based on BMI deviations
    if bmi < 18.5:
        index -= (18.5 - bmi) * 2
    elif bmi > 24.9:
        index -= (bmi - 24.9) * 2

    # Decrease based on calorie intake (assuming 2000 is ideal)
    if total_calories > 2000:
        index -= (total_calories - 2000) / 100
    elif total_calories < 1200:
        index -= (1200 - total_calories) / 200

    # Clamp between 0–100
    index = max(0, min(100, index))

    return round(index, 2)

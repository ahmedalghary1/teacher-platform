#!/usr/bin/env python3
"""
Script to verify and fix the LMS platform issues
منصة التعليم - نصلح المشاكل
"""

import json
import os

def create_test_data():
    """إنشاء بيانات اختبار"""
    data = {
        "users": [
            {
                "id": 1,
                "name": "د. أحمد محمود",
                "email": "ahmed@example.com",
                "password": "123456",
                "role": "teacher",
                "avatar": "👨‍🏫",
                "bio": "متخصص في الرياضيات وعلوم البرمجة",
                "joinDate": "2025-01-15",
                "totalStudents": 135,
                "avgRating": 4.8
            },
            {
                "id": 2,
                "name": "محمد علي",
                "email": "student1@example.com",
                "password": "123456",
                "role": "student",
                "avatar": "👦",
                "joinDate": "2025-06-01",
                "completedCourses": 2,
                "enrolledCourses": [1, 2]
            },
            {
                "id": 3,
                "name": "فاطمة محمد",
                "email": "student2@example.com",
                "password": "123456",
                "role": "student",
                "avatar": "👧",
                "joinDate": "2025-06-05",
                "completedCourses": 1,
                "enrolledCourses": [1, 3]
            }
        ],
        "courses": [
            {
                "id": 1,
                "title": "أساسيات البرمجة بلغة JavaScript",
                "description": "تعلم أساسيات لغة البرمجة JavaScript من الصفر بطريقة سهلة وممتعة",
                "instructor": 1,
                "image": "📱",
                "price": 0,
                "category": "برمجة",
                "level": "مبتدئ",
                "rating": 4.8,
                "students": 45,
                "createdDate": "2025-01-01"
            },
            {
                "id": 2,
                "title": "الرياضيات المتقدمة للمرحلة الثانوية",
                "description": "شرح مفصل للمواضيع المهمة في الرياضيات مع حل الأمثلة العملية",
                "instructor": 1,
                "image": "📐",
                "price": 50,
                "category": "رياضيات",
                "level": "متوسط",
                "rating": 4.9,
                "students": 32,
                "createdDate": "2025-01-05"
            },
            {
                "id": 3,
                "title": "اللغة الإنجليزية للمبتدئين",
                "description": "دورة شاملة تغطي أساسيات اللغة الإنجليزية مع تطبيقات عملية يومية",
                "instructor": 1,
                "image": "🌐",
                "price": 0,
                "category": "لغات",
                "level": "مبتدئ",
                "rating": 4.7,
                "students": 58,
                "createdDate": "2025-01-10"
            }
        ]
    }
    return data

if __name__ == "__main__":
    data = create_test_data()
    
    print("✅ البيانات الافتراضية:")
    print(f"   - عدد المستخدمين: {len(data['users'])}")
    print(f"   - عدد الكورسات: {len(data['courses'])}")
    print("\n👤 المستخدمون:")
    for user in data['users']:
        print(f"   - {user['name']} ({user['email']}) - {user['role']}")
    print("\n📚 الكورسات:")
    for course in data['courses']:
        print(f"   - {course['title']} - {course['category']}")

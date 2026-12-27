import unittest
from types import SimpleNamespace as Item
from intelligence import skill_review


class Review(unittest.TestCase):
    def test_declared_evidence(self):
        student = Item(skills=[Item(name="  machine LEARNING "), Item(name="C++")])
        company = Item(eligibility_rules=Item(mandatory_skills=[
            "Machine  Learning", "machine learning", "C", "C++", "  ", "SQL"
        ]))
        self.assertEqual(skill_review(student, company), {
            "matched": ["Machine  Learning", "C++"], "unlisted": ["C", "SQL"]
        })

    def test_empty(self):
        student = Item(skills=[])
        company = Item(eligibility_rules=Item(mandatory_skills=[]))
        self.assertEqual(skill_review(student, company), {"matched": [], "unlisted": []})

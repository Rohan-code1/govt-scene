const schemes = [
    // Maharashtra
    { id: 'mh-001', name: 'Maharashtra Shiksha Yojana', state: 'Maharashtra', sector: 'Education', description: 'Scholarships for students.', eligibility: 'Merit-based.' },
    { id: 'mh-002', name: 'Maharashtra Farmers Support', state: 'Maharashtra', sector: 'Agriculture', description: 'Subsidised seeds and loans.', eligibility: 'Small farmers.' },
    
    
    // Uttar Pradesh
    { id: 'up-001', name: 'UP Health Outreach', state: 'Uttar Pradesh', sector: 'Health', description: 'Mobile health clinics.', eligibility: 'All rural residents.' },
    { id: 'up-002', name: 'UP Women Empowerment', state: 'Uttar Pradesh', sector: 'Social Welfare', description: 'Skill training & credit for women.', eligibility: 'Women 18+.' },
    
    
    // Tamil Nadu
    { id: 'tn-001', name: 'TN Industrial Training', state: 'Tamil Nadu', sector: 'Skill Development', description: 'Vocational training & placements.', eligibility: 'Youth 18-30.' },
    { id: 'tn-002', name: 'TN Farmer Relief', state: 'Tamil Nadu', sector: 'Agriculture', description: 'Crop insurance & support.', eligibility: 'Registered farmers.' },
    
    
    // Gujarat
    { id: 'gj-001', name: 'Gujarat StartUp Yojana', state: 'Gujarat', sector: 'Entrepreneurship', description: 'Funding for startups.', eligibility: 'Young entrepreneurs.' },
    { id: 'gj-002', name: 'Gujarat Solar Subsidy', state: 'Gujarat', sector: 'Energy', description: 'Solar rooftop subsidy.', eligibility: 'Households & industries.' },
    
    
    // Karnataka
    { id: 'ka-001', name: 'Karnataka Milk Scheme', state: 'Karnataka', sector: 'Nutrition', description: 'Free milk for school children.', eligibility: 'Govt school students.' },
    { id: 'ka-002', name: 'Karnataka Tech Training', state: 'Karnataka', sector: 'Skill Development', description: 'IT training for youth.', eligibility: 'Graduates & diploma holders.' },
    
    
    // Rajasthan
    { id: 'rj-001', name: 'Rajasthan Girl Child Yojana', state: 'Rajasthan', sector: 'Social Welfare', description: 'Financial support for girl child.', eligibility: 'Families below poverty line.' },
    { id: 'rj-002', name: 'Rajasthan Solar Pump', state: 'Rajasthan', sector: 'Energy', description: 'Solar pumps for farmers.', eligibility: 'Registered farmers.' },
    
    
    // Bihar
    { id: 'br-001', name: 'Bihar Student Scholarship', state: 'Bihar', sector: 'Education', description: 'Scholarships for SC/ST students.', eligibility: 'SC/ST students.' },
    { id: 'br-002', name: 'Bihar Kisan Yojana', state: 'Bihar', sector: 'Agriculture', description: 'Loan waiver scheme.', eligibility: 'Small & marginal farmers.' },
    
    
    // West Bengal
    { id: 'wb-001', name: 'Kanyashree Prakalpa', state: 'West Bengal', sector: 'Social Welfare', description: 'Incentives for girl education.', eligibility: 'Girls aged 13-18.' },
    { id: 'wb-002', name: 'Sabooj Sathi', state: 'West Bengal', sector: 'Education', description: 'Free bicycles for students.', eligibility: 'Class 9-12 students.' },
    
    
    // Kerala
    { id: 'kl-001', name: 'Kerala Kudumbashree', state: 'Kerala', sector: 'Social Welfare', description: 'Women self-help groups.', eligibility: 'Women 18+.' },
    { id: 'kl-002', name: 'Kerala IT Mission', state: 'Kerala', sector: 'Skill Development', description: 'Digital training.', eligibility: 'Youth 18-35.' },
    
    
    // Madhya Pradesh
    { id: 'mp-001', name: 'MP Ladli Laxmi Yojana', state: 'Madhya Pradesh', sector: 'Social Welfare', description: 'Support for girl child.', eligibility: 'Girl children born in MP.' },
    { id: 'mp-002', name: 'MP Krishi Yojana', state: 'Madhya Pradesh', sector: 'Agriculture', description: 'Subsidised seeds.', eligibility: 'Small farmers.' },
    
    
    // Odisha
    { id: 'od-001', name: 'Odisha Biju Yuva Sashaktikaran', state: 'Odisha', sector: 'Education', description: 'Free laptops for students.', eligibility: '12th pass students.' },
    { id: 'od-002', name: 'Odisha KALIA Yojana', state: 'Odisha', sector: 'Agriculture', description: 'Support to farmers.', eligibility: 'Small & marginal farmers.' },
    
    
    // Punjab
    { id: 'pb-001', name: 'Punjab Free Coaching', state: 'Punjab', sector: 'Education', description: 'Coaching for competitive exams.', eligibility: 'Students below poverty line.' },
    { id: 'pb-002', name: 'Punjab Farmer Loan Waiver', state: 'Punjab', sector: 'Agriculture', description: 'Loan relief scheme.', eligibility: 'Farmers with crop loans.' },
    
    
    // Haryana
    { id: 'hr-001', name: 'Haryana Beti Bachao', state: 'Haryana', sector: 'Social Welfare', description: 'Girl child welfare.', eligibility: 'Families with girl children.' },
    { id: 'hr-002', name: 'Haryana Skill Yojana', state: 'Haryana', sector: 'Skill Development', description: 'Skill development for youth.', eligibility: 'Youth 18-30.' },
    
    
    // Delhi
    { id: 'dl-001', name: 'Delhi Free Electricity', state: 'Delhi', sector: 'Energy', description: 'Free power up to 200 units.', eligibility: 'Domestic users.' },
    { id: 'dl-002', name: 'Delhi Women Bus Travel', state: 'Delhi', sector: 'Transport', description: 'Free bus travel for women.', eligibility: 'Women residents of Delhi.' },
    
    
    // Assam
    { id: 'as-001', name: 'Assam Arunodoi Scheme', state: 'Assam', sector: 'Social Welfare', description: 'Financial aid to women.', eligibility: 'Poor families.' },
    { id: 'as-002', name: 'Assam Free Textbooks', state: 'Assam', sector: 'Education', description: 'Free books for students.', eligibility: 'Class 1-12 students.' },
    ]
    
    
    export default schemes
<?php
/**
 * FUATech Staff Recruitment — Automated NUC / CONUASS / CONTISS Eligibility Engine
 * & Federal Character Geopolitical Zone Mapper
 */

declare(strict_types=1);

function rec_geo_zone(string $state): string {
    $s = strtolower(trim($state));
    $map = [
        'south-south' => ['akwa ibom', 'bayelsa', 'cross river', 'delta', 'edo', 'rivers'],
        'south-east'  => ['abia', 'anambra', 'ebonyi', 'enugu', 'imo'],
        'south-west'  => ['ekiti', 'lagos', 'ogun', 'ondo', 'osun', 'oyo'],
        'north-central' => ['benue', 'fct - abuja', 'fct', 'abuja', 'kogi', 'kwara', 'nasarawa', 'niger', 'plateau'],
        'north-east'  => ['adamawa', 'bauchi', 'borno', 'gombe', 'taraba', 'yobe'],
        'north-west'  => ['jigawa', 'kaduna', 'kano', 'katsina', 'kebbi', 'sokoto', 'zamfara'],
    ];
    foreach ($map as $zone => $states) {
        if (in_array($s, $states, true)) {
            return ucwords($zone, '-');
        }
    }
    return 'Unspecified';
}

function rec_qual_rank(string $qual): int {
    $q = strtolower(trim($qual));
    if (str_contains($q, 'phd') || str_contains($q, 'doctor') || str_contains($q, 'd.phil')) return 6;
    if (str_contains($q, 'mbbs') || str_contains($q, 'md')) return 5;
    if (str_contains($q, 'master') || str_contains($q, 'm.sc') || str_contains($q, 'm.a') || str_contains($q, 'm.eng') || str_contains($q, 'm.ed') || str_contains($q, 'mphil')) return 5;
    if (str_contains($q, 'bachelor') || str_contains($q, 'b.sc') || str_contains($q, 'b.a') || str_contains($q, 'b.eng') || str_contains($q, 'b.tech') || str_contains($q, 'rn/rm')) return 4;
    if (str_contains($q, 'hnd')) return 3;
    if (str_contains($q, 'ond') || str_contains($q, 'nce')) return 2;
    if (str_contains($q, 'wassce') || str_contains($q, 'neco') || str_contains($q, 'ssce') || str_contains($q, 'trade test')) return 1;
    return 0;
}

function rec_evaluate_eligibility(array $input): array {
    $category = trim((string)($input['category'] ?? ''));
    $position = trim((string)($input['position'] ?? ''));
    $qual = trim((string)($input['highestQualification'] ?? ''));
    $grade = trim((string)($input['gradeClass'] ?? ''));
    $years = (float)($input['yearsExperience'] ?? 0);
    $prof = trim((string)($input['professionalBody'] ?? ''));
    $state = trim((string)($input['stateOfOrigin'] ?? ''));

    $qualRank = rec_qual_rank($qual);
    $geoZone = rec_geo_zone($state);
    $checks = [];

    // Default requirements
    $minQualRank = 1;
    $minQualLabel = 'WASSCE / NECO / Trade Test';
    $minYears = 0;
    $requiresProf = false;
    $profLabel = '';
    $checkDegreeClass = false;

    $posLower = strtolower($position);

    // Academic & Library Staff (CONUASS)
    if ($category === 'Academic Staff' || $category === 'Library Staff') {
        if ($posLower === 'professor') {
            $minQualRank = 6; $minQualLabel = 'PhD'; $minYears = 12;
        } elseif ($posLower === 'associate professor') {
            $minQualRank = 6; $minQualLabel = 'PhD'; $minYears = 9;
        } elseif ($posLower === 'senior lecturer' || $posLower === 'senior librarian') {
            $minQualRank = 6; $minQualLabel = 'PhD'; $minYears = 6;
        } elseif ($posLower === 'lecturer i' || $posLower === 'librarian i') {
            $minQualRank = 6; $minQualLabel = 'PhD'; $minYears = 3;
        } elseif ($posLower === 'lecturer ii' || $posLower === 'librarian ii') {
            $minQualRank = 5; $minQualLabel = "PhD or Master's + 3 yrs";
            $minYears = ($qualRank >= 6) ? 0 : 3;
        } elseif ($posLower === 'assistant lecturer' || $posLower === 'assistant librarian') {
            $minQualRank = 5; $minQualLabel = "Master's Degree"; $minYears = 0;
        }
        if ($category === 'Library Staff' && $posLower !== 'assistant librarian') {
            $requiresProf = true;
            $profLabel = 'LRCN Registration';
        }
    } else {
        // Non-Teaching Staff (CONTISS / CONMESS / CONHESS)
        if (str_contains($posLower, 'assistant registrar')) {
            $minQualRank = 4; $minQualLabel = "Bachelor's Degree"; $minYears = 6; $checkDegreeClass = true;
        } elseif (str_contains($posLower, 'principal procurement')) {
            $minQualRank = 3; $minQualLabel = "Bachelor's / HND"; $minYears = 5; $checkDegreeClass = true;
        } elseif (str_contains($posLower, 'medical officer')) {
            $minQualRank = 5; $minQualLabel = 'MBBS'; $minYears = 3; $requiresProf = true; $profLabel = 'MDCN Registration';
        } elseif (str_contains($posLower, 'nursing officer')) {
            $minQualRank = 4; $minQualLabel = 'B.Sc. Nursing / RN-RM'; $minYears = 3; $requiresProf = true; $profLabel = 'NMCN Registration';
        } elseif (str_contains($posLower, 'medical laboratory scientist')) {
            $minQualRank = 4; $minQualLabel = 'B.MLS / Medical Lab Science'; $minYears = 0; $requiresProf = true; $profLabel = 'MLSCN Registration';
        } elseif (str_contains($posLower, 'medical records officer')) {
            $minQualRank = 3; $minQualLabel = "Bachelor's / HND"; $minYears = 0; $requiresProf = true; $profLabel = 'HRORBN Registration'; $checkDegreeClass = true;
        } elseif (str_contains($posLower, 'engineer (works')) {
            $minQualRank = 3; $minQualLabel = "Bachelor's / HND Engineering"; $minYears = 3; $requiresProf = true; $profLabel = 'COREN Registration'; $checkDegreeClass = true;
        } elseif (str_contains($posLower, 'accountant i') || str_contains($posLower, 'internal auditor i')) {
            $minQualRank = 3; $minQualLabel = "Bachelor's / HND"; $minYears = 3; $requiresProf = true; $profLabel = 'ICAN / ANAN / ACCA'; $checkDegreeClass = true;
        } elseif (preg_match('/\b(administrative officer i|senior laboratory|technologist i|environmental officer i|farm officer i|confidential secretary i)\b/i', $posLower)) {
            $minQualRank = str_contains($posLower, 'administrative') ? 4 : 3;
            $minQualLabel = $minQualRank === 4 ? "Bachelor's Degree" : 'HND / Bachelor\'s';
            $minYears = 3; $checkDegreeClass = true;
        } elseif (preg_match('/\b(officer ii|accountant ii|auditor ii|technologist ii|system analyst|higher executive|higher store|higher library)\b/i', $posLower)) {
            $minQualRank = str_contains($posLower, 'administrative') ? 4 : 3;
            $minQualLabel = $minQualRank === 4 ? "Bachelor's Degree" : 'HND / Bachelor\'s';
            $minYears = 0; $checkDegreeClass = true;
        } elseif (str_contains($posLower, 'executive officer') || str_contains($posLower, 'computer operator')) {
            $minQualRank = 2; $minQualLabel = 'OND / Equivalent'; $minYears = 0;
        } else {
            $minQualRank = 1; $minQualLabel = 'WASSCE / NECO / Trade Test'; $minYears = 0;
        }
    }

    // 1. Qualification check (40 pts)
    $qualPassed = $qualRank >= $minQualRank;
    $checks[] = [
        'label' => 'Academic Qualification',
        'passed' => $qualPassed,
        'detail' => $qualPassed
            ? "Meets requirement ({$qual} vs min {$minQualLabel})"
            : "Below minimum ({$qual} provided; requires {$minQualLabel})",
    ];

    // 2. Experience check (30 pts)
    $expPassed = $years >= $minYears;
    $checks[] = [
        'label' => 'Cognate Experience',
        'passed' => $expPassed,
        'detail' => $expPassed
            ? "{$years} yr(s) meets minimum {$minYears} yr(s)"
            : "{$years} yr(s) provided; position requires at least {$minYears} yr(s)",
    ];

    // 3. Professional Registration check (20 pts if required, else bonus/N/A)
    $profPassed = !$requiresProf || $prof !== '';
    if ($requiresProf) {
        $checks[] = [
            'label' => $profLabel,
            'passed' => $profPassed,
            'detail' => $profPassed
                ? "Provided: {$prof}"
                : "Mandatory {$profLabel} not provided",
        ];
    }

    // 4. Degree Class / Grade check (10 pts)
    $gradePassed = true;
    if ($checkDegreeClass && $grade !== '') {
        $gl = strtolower($grade);
        if (str_contains($gl, 'third') || str_contains($gl, 'pass') || str_contains($gl, '3rd')) {
            $gradePassed = false;
        }
        $checks[] = [
            'label' => 'Degree / HND Grade Class',
            'passed' => $gradePassed,
            'detail' => $gradePassed
                ? "Acceptable class ({$grade})"
                : "Grade class ({$grade}) is below Second Class Lower / Lower Credit",
        ];
    }

    // Compute 0-100 score
    $score = 0;
    $score += $qualPassed ? 45 : ($qualRank === $minQualRank - 1 ? 20 : 0);
    $score += $expPassed ? 35 : ($minYears > 0 ? (int)round(min(1, $years / $minYears) * 25) : 35);
    $score += $profPassed ? 15 : 0;
    $score += $gradePassed ? 5 : 0;
    $score = max(0, min(100, $score));

    $allPassed = $qualPassed && $expPassed && $profPassed && $gradePassed;
    if ($allPassed) {
        $status = 'Meets Criteria';
    } elseif ($score >= 60) {
        $status = 'Needs Review';
    } else {
        $status = 'Below Minimum';
    }

    return [
        'status' => $status,
        'score' => $score,
        'checks' => $checks,
        'geoZone' => $geoZone,
    ];
}

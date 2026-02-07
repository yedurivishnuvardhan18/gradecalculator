import { GRADE_MAPPINGS } from "@/types/calculator";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Info } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function GradeChart() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const gradeColorMap: Record<string, string> = {
    "grade-o": "bg-grade-o",
    "grade-a-plus": "bg-grade-a-plus",
    "grade-a": "bg-grade-a",
    "grade-b-plus": "bg-grade-b-plus",
    "grade-b": "bg-grade-b",
    "grade-c": "bg-grade-c",
    "grade-p": "bg-grade-p",
    "grade-f": "bg-grade-f"
  };

  // Additional grades that are not in GRADE_MAPPINGS
  const additionalGrades = [{
    letter: 'I',
    description: 'Incomplete (GP: 4 if both sessionals ≥ 25)',
    color: 'bg-grade-p'
  }, {
    letter: 'Ab/R',
    description: 'Absent/Repeat (GP: 0)',
    color: 'bg-grade-f'
  }, {
    letter: 'L/AB',
    description: 'LE Absent (GP: 0, Final: F)',
    color: 'bg-grade-f'
  }];
  return <Card className="bg-card/80 backdrop-blur-sm border-3 border-pop-yellow/30 rounded-3xl pop-shadow-lg overflow-hidden">
      <CardHeader className="pb-2 px-4 sm:px-6 bg-pop-yellow/10">
        <h2 className="text-sm sm:text-base flex items-center gap-2 text-foreground font-bold">
          <div className="w-7 h-7 rounded-full bg-pop-yellow flex items-center justify-center animate-pulse-slow">
            <Info className="w-4 h-4 text-foreground animate-bounce-subtle" aria-hidden="true" />
          </div>
          Grade Conversion Chart
        </h2>
      </CardHeader>

      <CardContent className="space-y-4 sm:space-y-5 px-4 sm:px-6 pt-4">
        {/* Grade Conversion Chart */}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {GRADE_MAPPINGS.map((grade, index) => (
            <div 
              key={grade.letter} 
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-muted border-2 border-foreground/10 text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-110 hover:pop-shadow hover:-translate-y-1 animate-zoom-in"
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards', opacity: 0 }}
            >
              <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${gradeColorMap[grade.color]} border-2 border-white transition-transform duration-300 hover:scale-125`} />
              <span className="font-bold">{grade.letter}</span>
              <span className="text-muted-foreground hidden sm:inline">
                {grade.letter === "F" ? "< 4.00" : grade.letter === "P" ? "= 4.00" : `> ${grade.min.toFixed(2)}`}
              </span>
            </div>
          ))}
        </div>
        
        {/* Additional Special Grades */}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {additionalGrades.map((grade, index) => (
            <div 
              key={grade.letter} 
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-muted border-2 border-foreground/10 text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-110 hover:-translate-y-1 animate-zoom-in"
              style={{ animationDelay: `${(GRADE_MAPPINGS.length + index) * 0.05}s`, animationFillMode: 'forwards', opacity: 0 }}
            >
              <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${grade.color} border-2 border-white transition-transform duration-300 hover:scale-125`} />
              <span className="font-bold">{grade.letter}</span>
              <span className="text-muted-foreground hidden sm:inline">
                {grade.description}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>;
}


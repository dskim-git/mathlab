// 활동 컴포넌트는 next/dynamic 으로 지연 로딩한다(2026-12).
// 예전엔 243개를 정적으로 import 해 /learn 첫 진입에 8.7MB 청크 하나를 통째로 받았다
// (교과 학습 화면 3~5초 지연의 원인). 이제 화면에 실제로 나오는 활동의 코드만 그때 받는다.
// 새 활동을 추가할 때도 같은 꼴로 한 줄 쓴다:
//   const Foo = dynamic(() => import("./<교과>/<중단원>/<활동>/Foo"), { loading: ActivityLoading });
// 그리고 아래 REGISTRY 에 "slug": Foo, activitySlugs.ts 에 "slug" 를 함께 추가한다
// (둘이 어긋나면 타입 검사가 실패한다).
import type { ComponentType } from "react";
import dynamic from "next/dynamic";
import ActivityLoading from "./ActivityLoading";
import type { ActivitySlug } from "./activitySlugs";

// ─── 공통수학 ──────────────────────────────────────────────
// [1] 다항식 — (1) 다항식의 연산
const PolySortGame = dynamic(() => import("./common/1-1-polynomials/poly-sort-game/PolySortGame"), { loading: ActivityLoading });
const PolyAddSubGame = dynamic(() => import("./common/1-1-polynomials/poly-add-sub-game/PolyAddSubGame"), { loading: ActivityLoading });
const PolyMulExpand = dynamic(() => import("./common/1-1-polynomials/poly-mul-expand/PolyMulExpand"), { loading: ActivityLoading });
const GelosiaMul = dynamic(() => import("./common/1-1-polynomials/gelosia-mul/GelosiaMul"), { loading: ActivityLoading });
const AlgebraTileFormulas = dynamic(() => import("./common/1-1-polynomials/algebra-tile-formulas/AlgebraTileFormulas"), { loading: ActivityLoading });
const SyntheticDivPrinciple = dynamic(() => import("./common/1-1-polynomials/synthetic-div-principle/SyntheticDivPrinciple"), { loading: ActivityLoading });
const RemainderSameExpressions = dynamic(() => import("./common/1-1-polynomials/remainder-same-expressions/RemainderSameExpressions"), { loading: ActivityLoading });
const SyntheticDivSpreadsheet = dynamic(() => import("./common/1-1-polynomials/synthetic-div-spreadsheet/SyntheticDivSpreadsheet"), { loading: ActivityLoading });
const GelosiaDiv = dynamic(() => import("./common/1-1-polynomials/gelosia-div/GelosiaDiv"), { loading: ActivityLoading });
// [1] 다항식 — (2) 나머지정리와 인수분해
const IdentityGame = dynamic(() => import("./common/1-2-remainder-factorize/identity-game/IdentityGame"), { loading: ActivityLoading });
const UndefinedCoefficients = dynamic(() => import("./common/1-2-remainder-factorize/undefined-coefficients/UndefinedCoefficients"), { loading: ActivityLoading });
const PowerRemainderBooster = dynamic(() => import("./common/1-2-remainder-factorize/power-remainder-booster/PowerRemainderBooster"), { loading: ActivityLoading });
const FactorCandidateRadar = dynamic(() => import("./common/1-2-remainder-factorize/factor-candidate-radar/FactorCandidateRadar"), { loading: ActivityLoading });
const PrimeCompositeLock = dynamic(() => import("./common/1-2-remainder-factorize/prime-composite-lock/PrimeCompositeLock"), { loading: ActivityLoading });
const FactorPathfinderArcade = dynamic(() => import("./common/1-2-remainder-factorize/factor-pathfinder-arcade/FactorPathfinderArcade"), { loading: ActivityLoading });
// [2] 방정식과 부등식 — (1) 복소수와 이차방정식
const ComplexNumberTerms = dynamic(() => import("./common/2-1-complex-numbers/complex-number-terms/ComplexNumberTerms"), { loading: ActivityLoading });
const ComplexArithmeticGame = dynamic(() => import("./common/2-1-complex-numbers/complex-arithmetic-game/ComplexArithmeticGame"), { loading: ActivityLoading });
const ImaginaryUnitCycle = dynamic(() => import("./common/2-1-complex-numbers/imaginary-unit-cycle/ImaginaryUnitCycle"), { loading: ActivityLoading });
const NegativeSqrtTrap = dynamic(() => import("./common/2-1-complex-numbers/negative-sqrt-trap/NegativeSqrtTrap"), { loading: ActivityLoading });
const ConjugateRootsExplorer = dynamic(() => import("./common/2-1-complex-numbers/conjugate-roots-explorer/ConjugateRootsExplorer"), { loading: ActivityLoading });
const VietaRootsGame = dynamic(() => import("./common/2-1-complex-numbers/vieta-roots-game/VietaRootsGame"), { loading: ActivityLoading });
// [2] 방정식과 부등식 — (2) 이차방정식과 이차함수
const QuadFuncEquationExplorer = dynamic(() => import("./common/2-2-quadratic-function/quad-func-equation-explorer/QuadFuncEquationExplorer"), { loading: ActivityLoading });
const QuadLinePositionExplorer = dynamic(() => import("./common/2-2-quadratic-function/quad-line-position-explorer/QuadLinePositionExplorer"), { loading: ActivityLoading });
const QuadMaxminExplorer = dynamic(() => import("./common/2-2-quadratic-function/quad-maxmin-explorer/QuadMaxminExplorer"), { loading: ActivityLoading });
const QuadMaxminReallife = dynamic(() => import("./common/2-2-quadratic-function/quad-maxmin-reallife/QuadMaxminReallife"), { loading: ActivityLoading });
const QuadBridgeCurveFit = dynamic(() => import("./common/2-2-quadratic-function/quad-bridge-curve-fit/QuadBridgeCurveFit"), { loading: ActivityLoading });
// [2] 방정식과 부등식 — (3) 여러 가지 방정식과 부등식
const CubicQuarticEquationExplorer = dynamic(() => import("./common/2-3-equation-inequality/cubic-quartic-equation-explorer/CubicQuarticEquationExplorer"), { loading: ActivityLoading });
const EquationHistoryFlash = dynamic(() => import("./common/2-3-equation-inequality/equation-history-flash/EquationHistoryFlash"), { loading: ActivityLoading });
const OmegaLawExplorer = dynamic(() => import("./common/2-3-equation-inequality/omega-law-explorer/OmegaLawExplorer"), { loading: ActivityLoading });
const BabylonianCubicSolver = dynamic(() => import("./common/2-3-equation-inequality/babylonian-cubic-solver/BabylonianCubicSolver"), { loading: ActivityLoading });
const SimultaneousQuadraticQuiz = dynamic(() => import("./common/2-3-equation-inequality/simultaneous-quadratic-quiz/SimultaneousQuadraticQuiz"), { loading: ActivityLoading });
const LinearIneqSystemExplorer = dynamic(() => import("./common/2-3-equation-inequality/linear-ineq-system-explorer/LinearIneqSystemExplorer"), { loading: ActivityLoading });
const AbsValueIneqExplorer = dynamic(() => import("./common/2-3-equation-inequality/abs-value-ineq-explorer/AbsValueIneqExplorer"), { loading: ActivityLoading });
const QuadIneqGraphExplorer = dynamic(() => import("./common/2-3-equation-inequality/quad-ineq-graph-explorer/QuadIneqGraphExplorer"), { loading: ActivityLoading });
const QuadIneqMaxminReallife = dynamic(() => import("./common/2-3-equation-inequality/quad-ineq-maxmin-reallife/QuadIneqMaxminReallife"), { loading: ActivityLoading });
// [3] 경우의 수 — (1) 경우의 수
const DiceCountingExplorer = dynamic(() => import("./common/3-1-counting/dice-counting-explorer/DiceCountingExplorer"), { loading: ActivityLoading });
const AdditionMultiplicationRule = dynamic(() => import("./common/3-1-counting/addition-multiplication-rule/AdditionMultiplicationRule"), { loading: ActivityLoading });
const PermutationReallifeExplorer = dynamic(() => import("./common/3-1-counting/permutation-reallife-explorer/PermutationReallifeExplorer"), { loading: ActivityLoading });
const PermutationIdentityExplorer = dynamic(() => import("./common/3-1-counting/permutation-identity-explorer/PermutationIdentityExplorer"), { loading: ActivityLoading });
const CombinationReallifeExplorer = dynamic(() => import("./common/3-1-counting/combination-reallife-explorer/CombinationReallifeExplorer"), { loading: ActivityLoading });
const PermCombGrowthRace = dynamic(() => import("./common/3-1-counting/perm-comb-growth-race/PermCombGrowthRace"), { loading: ActivityLoading });
const CombinationIdentityExplorer = dynamic(() => import("./common/3-1-counting/combination-identity-explorer/CombinationIdentityExplorer"), { loading: ActivityLoading });
const CombinationApplicationExplorer = dynamic(() => import("./common/3-1-counting/combination-application-explorer/CombinationApplicationExplorer"), { loading: ActivityLoading });
const CountingDailySumin = dynamic(() => import("./common/3-1-counting/counting-daily-sumin/CountingDailySumin"), { loading: ActivityLoading });
const MapColoringExplorer = dynamic(() => import("./common/3-1-counting/map-coloring-explorer/MapColoringExplorer"), { loading: ActivityLoading });
const MatrixPixelExplorer = dynamic(() => import("./common/4-1-matrix/matrix-pixel-explorer/MatrixPixelExplorer"), { loading: ActivityLoading });
const MatrixEqualityGame = dynamic(() => import("./common/4-1-matrix/matrix-equality-game/MatrixEqualityGame"), { loading: ActivityLoading });
const MatrixOpsExplore = dynamic(() => import("./common/4-1-matrix/matrix-ops-explore/MatrixOpsExplore"), { loading: ActivityLoading });
const MatrixMulReallife = dynamic(() => import("./common/4-1-matrix/matrix-mul-reallife/MatrixMulReallife"), { loading: ActivityLoading });
const MatrixCardDiceGame = dynamic(() => import("./common/4-1-matrix/matrix-card-dice-game/MatrixCardDiceGame"), { loading: ActivityLoading });
const MatrixCipherExplorer = dynamic(() => import("./common/4-1-matrix/matrix-cipher-explorer/MatrixCipherExplorer"), { loading: ActivityLoading });
const MatrixPopulationMigration = dynamic(() => import("./common/4-1-matrix/matrix-population-migration/MatrixPopulationMigration"), { loading: ActivityLoading });

// ─── 공통수학2 ──────────────────────────────────────────────
// [1] 도형의 방정식 — (1) 평면좌표 · 선분의 내분
const TwoPointDistanceLab = dynamic(() => import("./common2/1-1-1-segment-division/two-point-distance/TwoPointDistanceLab"), { loading: ActivityLoading });
const InternalDivisionLab = dynamic(() => import("./common2/1-1-1-segment-division/internal-division-lab/InternalDivisionLab"), { loading: ActivityLoading });
const CentroidLab = dynamic(() => import("./common2/1-1-1-segment-division/centroid-lab/CentroidLab"), { loading: ActivityLoading });
const BlockStackingLab = dynamic(() => import("./common2/1-1-1-segment-division/block-stacking-lab/BlockStackingLab"), { loading: ActivityLoading });
// [1] 도형의 방정식 — (2) 직선의 방정식 · 두 직선의 평행과 수직
const LineEquationLab = dynamic(() => import("./common2/1-1-2-parallel-perpendicular/line-equation-lab/LineEquationLab"), { loading: ActivityLoading });
const TwoLinesRelationLab = dynamic(() => import("./common2/1-1-2-parallel-perpendicular/two-lines-relation-lab/TwoLinesRelationLab"), { loading: ActivityLoading });
// [1] 도형의 방정식 — (3) 점과 직선 사이의 거리
const PointLineDistanceLab = dynamic(() => import("./common2/1-1-3-point-line-distance/point-line-distance-lab/PointLineDistanceLab"), { loading: ActivityLoading });
const ParallelPerpLab = dynamic(() => import("./common2/1-1-3-point-line-distance/parallel-perp-lab/ParallelPerpLab"), { loading: ActivityLoading });
// [1] 도형의 방정식 — (4) 원의 방정식
const CircleEquationLab = dynamic(() => import("./common2/1-2-1-circle-equation/circle-equation-lab/CircleEquationLab"), { loading: ActivityLoading });
const CircleGeneralFormLab = dynamic(() => import("./common2/1-2-1-circle-equation/circle-general-form-lab/CircleGeneralFormLab"), { loading: ActivityLoading });
const TangentAxisCircleLab = dynamic(() => import("./common2/1-2-1-circle-equation/tangent-axis-circle-lab/TangentAxisCircleLab"), { loading: ActivityLoading });
const ApolloniusCircleLab = dynamic(() => import("./common2/1-2-1-circle-equation/apollonius-circle-lab/ApolloniusCircleLab"), { loading: ActivityLoading });
const CircleLineRelationLab = dynamic(() => import("./common2/1-2-2-circle-line-relation/circle-line-relation-lab/CircleLineRelationLab"), { loading: ActivityLoading });
const CircleTangentLineLab = dynamic(() => import("./common2/1-2-2-circle-line-relation/circle-tangent-line-lab/CircleTangentLineLab"), { loading: ActivityLoading });
const TranslationLab = dynamic(() => import("./common2/1-3-1-translation/translation-lab/TranslationLab"), { loading: ActivityLoading });
const ReflectionLab = dynamic(() => import("./common2/1-3-2-reflection/reflection-lab/ReflectionLab"), { loading: ActivityLoading });
const LineYxReflectionLab = dynamic(() => import("./common2/1-3-2-reflection/line-yx-reflection-lab/LineYxReflectionLab"), { loading: ActivityLoading });
const GeneralSymmetryLab = dynamic(() => import("./common2/1-3-2-reflection/general-symmetry-lab/GeneralSymmetryLab"), { loading: ActivityLoading });
const ShortestPathLab = dynamic(() => import("./common2/1-3-2-reflection/shortest-path-lab/ShortestPathLab"), { loading: ActivityLoading });
const TessellationLab = dynamic(() => import("./common2/1-3-2-reflection/tessellation-lab/TessellationLab"), { loading: ActivityLoading });
const MoveCardLab = dynamic(() => import("./common2/1-3-2-reflection/move-card-lab/MoveCardLab"), { loading: ActivityLoading });
// 2-1-1 집합의 뜻과 표현
const SetNotationLab = dynamic(() => import("./common2/2-1-1-set-notation/set-notation-lab/SetNotationLab"), { loading: ActivityLoading });
const SetGameLab = dynamic(() => import("./common2/2-1-1-set-notation/set-game-lab/SetGameLab"), { loading: ActivityLoading });
// 2-1-2 집합 사이의 포함관계
const SubsetLab = dynamic(() => import("./common2/2-1-2-subset/subset-lab/SubsetLab"), { loading: ActivityLoading });
const SubsetCountLab = dynamic(() => import("./common2/2-1-2-subset/subset-count-lab/SubsetCountLab"), { loading: ActivityLoading });
// 2-1-3 집합의 연산
const UnionIntersectionLab = dynamic(() => import("./common2/2-1-3-set-operation/union-intersection-lab/UnionIntersectionLab"), { loading: ActivityLoading });
const SetLawLab = dynamic(() => import("./common2/2-1-3-set-operation/set-law-lab/SetLawLab"), { loading: ActivityLoading });
const ComplementLab = dynamic(() => import("./common2/2-1-3-set-operation/complement-lab/ComplementLab"), { loading: ActivityLoading });
const DeMorganLab = dynamic(() => import("./common2/2-1-3-set-operation/de-morgan-lab/DeMorganLab"), { loading: ActivityLoading });
const SetMachineLab = dynamic(() => import("./common2/2-1-3-set-operation/set-machine-lab/SetMachineLab"), { loading: ActivityLoading });
// 2-2-1 명제와 조건
const PropositionLab = dynamic(() => import("./common2/2-2-1-proposition/proposition-lab/PropositionLab"), { loading: ActivityLoading });
const NegationLab = dynamic(() => import("./common2/2-2-1-proposition/negation-lab/NegationLab"), { loading: ActivityLoading });
const QuantifierLab = dynamic(() => import("./common2/2-2-1-proposition/quantifier-lab/QuantifierLab"), { loading: ActivityLoading });
const ConditionalTruthLab = dynamic(() => import("./common2/2-2-2-conditional/conditional-truth-lab/ConditionalTruthLab"), { loading: ActivityLoading });
const ConverseContrapositiveLab = dynamic(() => import("./common2/2-2-2-conditional/converse-contrapositive-lab/ConverseContrapositiveLab"), { loading: ActivityLoading });
const NecessarySufficientLab = dynamic(() => import("./common2/2-2-2-conditional/necessary-sufficient-lab/NecessarySufficientLab"), { loading: ActivityLoading });
const ProofBasicsLab = dynamic(() => import("./common2/2-2-3-proof/proof-basics-lab/ProofBasicsLab"), { loading: ActivityLoading });
const IndirectProofLab = dynamic(() => import("./common2/2-2-3-proof/indirect-proof-lab/IndirectProofLab"), { loading: ActivityLoading });
const AbsoluteInequalityLab = dynamic(() => import("./common2/2-2-3-proof/absolute-inequality-lab/AbsoluteInequalityLab"), { loading: ActivityLoading });
const FunctionBasicsLab = dynamic(() => import("./common2/3-1-1-function/function-basics-lab/FunctionBasicsLab"), { loading: ActivityLoading });
const FunctionTypesLab = dynamic(() => import("./common2/3-1-1-function/function-types-lab/FunctionTypesLab"), { loading: ActivityLoading });
const CompositeFunctionLab = dynamic(() => import("./common2/3-1-2-composite/composite-function-lab/CompositeFunctionLab"), { loading: ActivityLoading });
const InverseFunctionLab = dynamic(() => import("./common2/3-1-3-inverse/inverse-function-lab/InverseFunctionLab"), { loading: ActivityLoading });
const InverseGraphLab = dynamic(() => import("./common2/3-1-3-inverse/inverse-graph-lab/InverseGraphLab"), { loading: ActivityLoading });
const CipherInverseLab = dynamic(() => import("./common2/3-1-3-inverse/cipher-inverse-lab/CipherInverseLab"), { loading: ActivityLoading });
const RationalBasicsLab = dynamic(() => import("./common2/3-2-1-rational-function/rational-basics-lab/RationalBasicsLab"), { loading: ActivityLoading });
const RationalGraphLab = dynamic(() => import("./common2/3-2-1-rational-function/rational-graph-lab/RationalGraphLab"), { loading: ActivityLoading });
const IrrationalBasicsLab = dynamic(() => import("./common2/3-2-2-irrational-function/irrational-basics-lab/IrrationalBasicsLab"), { loading: ActivityLoading });
const IrrationalGraphLab = dynamic(() => import("./common2/3-2-2-irrational-function/irrational-graph-lab/IrrationalGraphLab"), { loading: ActivityLoading });
const IrrationalLifeLab = dynamic(() => import("./common2/3-2-2-irrational-function/irrational-life-lab/IrrationalLifeLab"), { loading: ActivityLoading });
const FunctionArtLab = dynamic(() => import("./common2/3-2-2-irrational-function/function-art-lab/FunctionArtLab"), { loading: ActivityLoading });

// ─── 경제수학 ──────────────────────────────────────────────
// [1] 수와 생활 속 경제 — (1) 생활 속 경제지표·환율·세금 / (2) 금융
// 1-1-1 생활 속 경제지표
const StockIndexLab = dynamic(() => import("./economics/1-1-1-economic-indicators/stock-index-lab/StockIndexLab"), { loading: ActivityLoading });
const GdpGrowthLab = dynamic(() => import("./economics/1-1-1-economic-indicators/gdp-growth-lab/GdpGrowthLab"), { loading: ActivityLoading });
const PercentagePointLab = dynamic(() => import("./economics/1-1-1-economic-indicators/percentage-point-lab/PercentagePointLab"), { loading: ActivityLoading });
const EmploymentLab = dynamic(() => import("./economics/1-1-1-economic-indicators/employment-lab/EmploymentLab"), { loading: ActivityLoading });
// 1-1-2 환율
const ExchangeRateLab = dynamic(() => import("./economics/1-1-2-exchange-rate/exchange-rate-lab/ExchangeRateLab"), { loading: ActivityLoading });
const ExchangeImpactLab = dynamic(() => import("./economics/1-1-2-exchange-rate/exchange-impact-lab/ExchangeImpactLab"), { loading: ActivityLoading });
const BigMacLab = dynamic(() => import("./economics/1-1-2-exchange-rate/bigmac-index-lab/BigMacLab"), { loading: ActivityLoading });
const ExchangeSmartLab = dynamic(() => import("./economics/1-1-2-exchange-rate/exchange-smart-lab/ExchangeSmartLab"), { loading: ActivityLoading });
// 1-1-3 세금
const TaxLab = dynamic(() => import("./economics/1-1-3-tax/tax-lab/TaxLab"), { loading: ActivityLoading });
const TaxRatesLab = dynamic(() => import("./economics/1-1-3-tax/tax-rates-lab/TaxRatesLab"), { loading: ActivityLoading });
const IncomeTaxLab = dynamic(() => import("./economics/1-1-3-tax/income-tax-lab/IncomeTaxLab"), { loading: ActivityLoading });
const CorporateTaxLab = dynamic(() => import("./economics/1-1-3-tax/corporate-tax-lab/CorporateTaxLab"), { loading: ActivityLoading });
const VatLab = dynamic(() => import("./economics/1-1-3-tax/vat-lab/VatLab"), { loading: ActivityLoading });
const ExciseTaxLab = dynamic(() => import("./economics/1-1-3-tax/excise-tax-lab/ExciseTaxLab"), { loading: ActivityLoading });
const CustomsLab = dynamic(() => import("./economics/1-1-3-tax/customs-lab/CustomsLab"), { loading: ActivityLoading });
// 1-2-1 이자와 원리합계
const InterestRateLab = dynamic(() => import("./economics/1-2-1-interest/interest-rate-lab/InterestRateLab"), { loading: ActivityLoading });
const SimpleInterestLab = dynamic(() => import("./economics/1-2-1-interest/simple-interest-lab/SimpleInterestLab"), { loading: ActivityLoading });
const CompoundInterestLab = dynamic(() => import("./economics/1-2-1-interest/compound-interest-lab/CompoundInterestLab"), { loading: ActivityLoading });
const RuleOf72Lab = dynamic(() => import("./economics/1-2-1-interest/rule-of-72-lab/RuleOf72Lab"), { loading: ActivityLoading });
const ContinuousCompoundLab = dynamic(() => import("./economics/1-2-1-interest/continuous-compound-lab/ContinuousCompoundLab"), { loading: ActivityLoading });
const InstallmentSavingsLab = dynamic(() => import("./economics/1-2-1-interest/installment-savings-lab/InstallmentSavingsLab"), { loading: ActivityLoading });
// 1-2-2 현재가치와 할인율
const PresentValueLab = dynamic(() => import("./economics/1-2-2-present-value/present-value-lab/PresentValueLab"), { loading: ActivityLoading });
// 1-2-3 연금
const PensionLab = dynamic(() => import("./economics/1-2-3-pension/pension-lab/PensionLab"), { loading: ActivityLoading });
const BudgetLifeLab = dynamic(() => import("./economics/1-2-3-pension/budget-life-lab/BudgetLifeLab"), { loading: ActivityLoading });
// 2-1-1 생산함수와 비용함수
const ProductionFunctionLab = dynamic(() => import("./economics/2-1-1-production-cost/production-function-lab/ProductionFunctionLab"), { loading: ActivityLoading });
const CostFunctionLab = dynamic(() => import("./economics/2-1-1-production-cost/cost-function-lab/CostFunctionLab"), { loading: ActivityLoading });
// 2-1-2 수요함수와 공급함수
const DemandSupplyLab = dynamic(() => import("./economics/2-1-2-demand-supply/demand-supply-lab/DemandSupplyLab"), { loading: ActivityLoading });
const DemandForecastLab = dynamic(() => import("./economics/2-1-2-demand-supply/demand-forecast-lab/DemandForecastLab"), { loading: ActivityLoading });
const UtilityFunctionLab = dynamic(() => import("./economics/2-1-3-utility/utility-function-lab/UtilityFunctionLab"), { loading: ActivityLoading });
const OrdinalCardinalLab = dynamic(() => import("./economics/2-1-3-utility/ordinal-cardinal-lab/OrdinalCardinalLab"), { loading: ActivityLoading });
// 2-2-1 균형가격의 결정
const EquilibriumPriceLab = dynamic(() => import("./economics/2-2-1-equilibrium/equilibrium-price-lab/EquilibriumPriceLab"), { loading: ActivityLoading });
const MarketAdjustLab = dynamic(() => import("./economics/2-2-1-equilibrium/market-adjust-lab/MarketAdjustLab"), { loading: ActivityLoading });
// 2-2-2 균형가격의 변화
const EquilibriumChangeLab = dynamic(() => import("./economics/2-2-2-equilibrium-change/equilibrium-change-lab/EquilibriumChangeLab"), { loading: ActivityLoading });
const TaxExplorerLab = dynamic(() => import("./economics/2-2-2-equilibrium-change/tax-explorer-lab/TaxExplorerLab"), { loading: ActivityLoading });
const InflationLab = dynamic(() => import("./economics/2-2-2-equilibrium-change/inflation-lab/InflationLab"), { loading: ActivityLoading });
const RegionLab = dynamic(() => import("./economics/2-2-3-inequality-region/region-lab/RegionLab"), { loading: ActivityLoading });
const SystemRegionLab = dynamic(() => import("./economics/2-2-3-inequality-region/system-region-lab/SystemRegionLab"), { loading: ActivityLoading });
const LinearProgrammingLab = dynamic(() => import("./economics/2-2-3-inequality-region/linear-programming-lab/LinearProgrammingLab"), { loading: ActivityLoading });
const PolygonRegionLab = dynamic(() => import("./economics/2-2-3-inequality-region/polygon-region-lab/PolygonRegionLab"), { loading: ActivityLoading });
const MatrixLab = dynamic(() => import("./economics/3-1-1-matrix-operations/matrix-lab/MatrixLab"), { loading: ActivityLoading });
const RowSumMeanLab = dynamic(() => import("./economics/3-1-1-matrix-operations/row-sum-mean-lab/RowSumMeanLab"), { loading: ActivityLoading });
const InverseMatrixLab = dynamic(() => import("./economics/3-2-1-inverse-matrix/inverse-matrix-lab/InverseMatrixLab"), { loading: ActivityLoading });
const LinearSystemLab = dynamic(() => import("./economics/3-2-2-matrix-application/linear-system-lab/LinearSystemLab"), { loading: ActivityLoading });
const MatrixUseLab = dynamic(() => import("./economics/3-2-2-matrix-application/matrix-use-lab/MatrixUseLab"), { loading: ActivityLoading });
const LimitLab = dynamic(() => import("./economics/4-1-1-function-limit/limit-lab/LimitLab"), { loading: ActivityLoading });
const DerivativeLab = dynamic(() => import("./economics/4-1-2-differentiation/derivative-lab/DerivativeLab"), { loading: ActivityLoading });
const MarginalLab = dynamic(() => import("./economics/4-1-3-economic-derivative/marginal-lab/MarginalLab"), { loading: ActivityLoading });
const DilemmaLab = dynamic(() => import("./economics/4-1-3-economic-derivative/dilemma-lab/DilemmaLab"), { loading: ActivityLoading });
const ExtremumLab = dynamic(() => import("./economics/4-1-4-graph-shape/extremum-lab/ExtremumLab"), { loading: ActivityLoading });
const ShapeLab = dynamic(() => import("./economics/4-1-4-graph-shape/shape-lab/ShapeLab"), { loading: ActivityLoading });
const ElasticityLab = dynamic(() => import("./economics/4-2-1-elasticity/elasticity-lab/ElasticityLab"), { loading: ActivityLoading });
const SupplyElasticityLab = dynamic(() => import("./economics/4-2-1-elasticity/supply-elasticity-lab/SupplyElasticityLab"), { loading: ActivityLoading });
const ElasticityGraphLab = dynamic(() => import("./economics/4-2-1-elasticity/elasticity-graph-lab/ElasticityGraphLab"), { loading: ActivityLoading });
const OptimizationLab = dynamic(() => import("./economics/4-2-2-optimization/optimization-lab/OptimizationLab"), { loading: ActivityLoading });

// ─── 확률과통계 ────────────────────────────────────────────
// 1-1 순열과 조합
const RepPermPassword = dynamic(() => import("./probability/1-1-permutations-combinations/rep-perm-password/RepPermPassword"), { loading: ActivityLoading });
const RepPermMorse = dynamic(() => import("./probability/1-1-permutations-combinations/rep-perm-morse/RepPermMorse"), { loading: ActivityLoading });
const RepPermTiles = dynamic(() => import("./probability/1-1-permutations-combinations/rep-perm-tiles/RepPermTiles"), { loading: ActivityLoading });
const RepPermDice = dynamic(() => import("./probability/1-1-permutations-combinations/rep-perm-dice/RepPermDice"), { loading: ActivityLoading });
const TricolorFlagPerm = dynamic(() => import("./probability/1-1-permutations-combinations/tricolor-flag/TricolorFlagPerm"), { loading: ActivityLoading });
const CubePathPerm = dynamic(() => import("./probability/1-1-permutations-combinations/cube-path/CubePathPerm"), { loading: ActivityLoading });
const WordDiamondPerm = dynamic(() => import("./probability/1-1-permutations-combinations/word-diamond/WordDiamondPerm"), { loading: ActivityLoading });
const RepCombStarsBars = dynamic(() => import("./probability/1-1-permutations-combinations/rep-comb-stars-bars/RepCombStarsBars"), { loading: ActivityLoading });
const PolyExpandTermCount = dynamic(() => import("./probability/1-1-permutations-combinations/poly-expand-terms/PolyExpandTermCount"), { loading: ActivityLoading });
const FunctionCountLab = dynamic(() => import("./probability/1-1-permutations-combinations/function-count/FunctionCountLab"), { loading: ActivityLoading });

// 1-2 이항정리
const BinomialCoeffViz = dynamic(() => import("./probability/1-2-binomial-theorem/binomial-coeff-viz/BinomialCoeffViz"), { loading: ActivityLoading });
const BinomialTheoremApply = dynamic(() => import("./probability/1-2-binomial-theorem/binomial-theorem-apply/BinomialTheoremApply"), { loading: ActivityLoading });
const GaltonBoard = dynamic(() => import("./probability/1-2-binomial-theorem/galton-board/GaltonBoard"), { loading: ActivityLoading });
const PascalTriangleProperties = dynamic(() => import("./probability/1-2-binomial-theorem/pascal-triangle-properties/PascalTriangleProperties"), { loading: ActivityLoading });
const PolygonCountCircles = dynamic(() => import("./probability/1-2-binomial-theorem/polygon-count-circles/PolygonCountCircles"), { loading: ActivityLoading });
const PascalFractal = dynamic(() => import("./probability/1-2-binomial-theorem/pascal-fractal/PascalFractal"), { loading: ActivityLoading });
const MorraGame = dynamic(() => import("./probability/1-2-binomial-theorem/morra-game/MorraGame"), { loading: ActivityLoading });

// 2-1 확률의 개념과 활용
const TrialEventVocabGame = dynamic(() => import("./probability/2-1-prob-concept/trial-event-vocab-game/TrialEventVocabGame"), { loading: ActivityLoading });
const WeirdDiceSim = dynamic(() => import("./probability/2-1-prob-concept/weird-dice-sim/WeirdDiceSim"), { loading: ActivityLoading });
const StatisticalProbSim = dynamic(() => import("./probability/2-1-prob-concept/statistical-prob-sim/StatisticalProbSim"), { loading: ActivityLoading });
const StatProbExperiment = dynamic(() => import("./probability/2-1-prob-concept/stat-prob-experiment/StatProbExperiment"), { loading: ActivityLoading });
const DiceLab = dynamic(() => import("./probability/2-1-prob-concept/dice-lab/DiceLab"), { loading: ActivityLoading });
const BuffonNeedle = dynamic(() => import("./probability/2-1-prob-concept/buffon-needle/BuffonNeedle"), { loading: ActivityLoading });
const BertrandParadox = dynamic(() => import("./probability/2-1-prob-concept/bertrand-paradox/BertrandParadox"), { loading: ActivityLoading });
const ProbBasicProperties = dynamic(() => import("./probability/2-1-prob-concept/prob-basic-properties/ProbBasicProperties"), { loading: ActivityLoading });

// 2-1-2 확률의 덧셈정리
const ProbAdditionTheorem = dynamic(() => import("./probability/2-1-prob-concept/prob-addition-theorem/ProbAdditionTheorem"), { loading: ActivityLoading });
const BirthdayParadoxMini = dynamic(() => import("./probability/2-1-prob-concept/birthday-paradox-mini/BirthdayParadoxMini"), { loading: ActivityLoading });
const SimpsonsParadoxMini = dynamic(() => import("./probability/2-1-prob-concept/simpsons-paradox-mini/SimpsonsParadoxMini"), { loading: ActivityLoading });

// 2-2-1 조건부확률
const OddPrimeConditional = dynamic(() => import("./probability/2-2-conditional-prob/odd-prime-conditional/OddPrimeConditional"), { loading: ActivityLoading });
const ConditionalProbExplorer = dynamic(() => import("./probability/2-2-conditional-prob/conditional-prob-explorer/ConditionalProbExplorer"), { loading: ActivityLoading });
const BayesTheoremMini = dynamic(() => import("./probability/2-2-conditional-prob/bayes-theorem-mini/BayesTheoremMini"), { loading: ActivityLoading });
const MontyHallMini = dynamic(() => import("./probability/2-2-conditional-prob/monty-hall-mini/MontyHallMini"), { loading: ActivityLoading });
const NontransitiveDice = dynamic(() => import("./probability/2-2-conditional-prob/nontransitive-dice/NontransitiveDice"), { loading: ActivityLoading });

// 2-2-2 사건의 독립과 종속
const IndependenceVsExclusive = dynamic(() => import("./probability/2-2-conditional-prob/independence-vs-exclusive/IndependenceVsExclusive"), { loading: ActivityLoading });
const DeMereLetter = dynamic(() => import("./probability/2-2-conditional-prob/de-mere-letter/DeMereLetter"), { loading: ActivityLoading });
const IndependentTrialApply = dynamic(() => import("./probability/2-2-conditional-prob/independent-trial-apply/IndependentTrialApply"), { loading: ActivityLoading });
const RandomResponseSurvey = dynamic(() => import("./probability/2-2-conditional-prob/random-response-survey/RandomResponseSurvey"), { loading: ActivityLoading });
const MonteCarloSim = dynamic(() => import("./probability/2-2-conditional-prob/monte-carlo-sim/MonteCarloSim"), { loading: ActivityLoading });

// 3-1-1 확률변수와 확률분포
const RvClassifyGame = dynamic(() => import("./probability/3-1-prob-distribution/rv-classify-game/RvClassifyGame"), { loading: ActivityLoading });
const DistributionZoo = dynamic(() => import("./probability/3-1-prob-distribution/distribution-zoo/DistributionZoo"), { loading: ActivityLoading });

// 3-1-2 이산확률변수의 기댓값과 표준편차
const SeunggyeongdoSim = dynamic(() => import("./probability/3-1-prob-distribution/seunggyeongdo-sim/SeunggyeongdoSim"), { loading: ActivityLoading });
const AxbNumberLineLab = dynamic(() => import("./probability/3-1-prob-distribution/axb-number-line-lab/AxbNumberLineLab"), { loading: ActivityLoading });
const RvMeanVarLab = dynamic(() => import("./probability/3-1-prob-distribution/rv-mean-var-lab/RvMeanVarLab"), { loading: ActivityLoading });
const RvSpreadsheetLab = dynamic(() => import("./probability/3-1-prob-distribution/rv-spreadsheet-lab/RvSpreadsheetLab"), { loading: ActivityLoading });

// 3-1-3 이항분포
const BinomialMeanVarExplorer = dynamic(() => import("./probability/3-1-prob-distribution/binomial-mean-var-explorer/BinomialMeanVarExplorer"), { loading: ActivityLoading });
const BinomialGraphSim = dynamic(() => import("./probability/3-1-prob-distribution/binomial-graph-sim/BinomialGraphSim"), { loading: ActivityLoading });
const LlnBinomialSimple = dynamic(() => import("./probability/3-1-prob-distribution/lln-binomial-simple/LlnBinomialSimple"), { loading: ActivityLoading });
const HardyWeinbergMini = dynamic(() => import("./probability/3-1-prob-distribution/hardy-weinberg-mini/HardyWeinbergMini"), { loading: ActivityLoading });

// 3-1-4 정규분포
const NormalCompareP5 = dynamic(() => import("./probability/3-1-prob-distribution/normal-compare-p5/NormalCompareP5"), { loading: ActivityLoading });
const StdNormalTableQuiz = dynamic(() => import("./probability/3-1-prob-distribution/std-normal-table-quiz/StdNormalTableQuiz"), { loading: ActivityLoading });
const BinomNormalApprox = dynamic(() => import("./probability/3-1-prob-distribution/binom-normal-approx/BinomNormalApprox"), { loading: ActivityLoading });

// 3-2-1 모집단과 표본
const CensusOrSampleQuiz = dynamic(() => import("./probability/3-2-statistical-estimation/census-or-sample-quiz/CensusOrSampleQuiz"), { loading: ActivityLoading });
const RandomSamplingLab = dynamic(() => import("./probability/3-2-statistical-estimation/random-sampling-lab/RandomSamplingLab"), { loading: ActivityLoading });
const SamplingMethodsLab = dynamic(() => import("./probability/3-2-statistical-estimation/sampling-methods-lab/SamplingMethodsLab"), { loading: ActivityLoading });

// 3-2-2 모평균의 추정
const PopSampleMeanLab = dynamic(() => import("./probability/3-2-statistical-estimation/pop-sample-mean-lab/PopSampleMeanLab"), { loading: ActivityLoading });
const SampleVarianceN1Lab = dynamic(() => import("./probability/3-2-statistical-estimation/sample-variance-n1-lab/SampleVarianceN1Lab"), { loading: ActivityLoading });
const SampleMeanDistLab = dynamic(() => import("./probability/3-2-statistical-estimation/sample-mean-dist-lab/SampleMeanDistLab"), { loading: ActivityLoading });
const SamplingMeanRelationLab = dynamic(() => import("./probability/3-2-statistical-estimation/sampling-mean-relation-lab/SamplingMeanRelationLab"), { loading: ActivityLoading });
const CiConfidenceTradeoffLab = dynamic(() => import("./probability/3-2-statistical-estimation/ci-confidence-tradeoff-lab/CiConfidenceTradeoffLab"), { loading: ActivityLoading });
const CiMeaningLab = dynamic(() => import("./probability/3-2-statistical-estimation/ci-meaning-lab/CiMeaningLab"), { loading: ActivityLoading });
const CiLengthFactorsLab = dynamic(() => import("./probability/3-2-statistical-estimation/ci-length-factors-lab/CiLengthFactorsLab"), { loading: ActivityLoading });

// 3-2-3 모비율의 추정
const SampleProportionDistLab = dynamic(() => import("./probability/3-2-statistical-estimation/sample-proportion-dist-lab/SampleProportionDistLab"), { loading: ActivityLoading });
const CiProportionLab = dynamic(() => import("./probability/3-2-statistical-estimation/ci-proportion-lab/CiProportionLab"), { loading: ActivityLoading });
const CiProportionNewsLab = dynamic(() => import("./probability/3-2-statistical-estimation/ci-proportion-news-lab/CiProportionNewsLab"), { loading: ActivityLoading });

// 교육과정 외(X) — 원순열·분할
const CircularPermAnchor = dynamic(() => import("./probability/X-extracurricular/circular-perm-anchor/CircularPermAnchor"), { loading: ActivityLoading });
const PolygonEdgeArrangements = dynamic(() => import("./probability/X-extracurricular/polygon-edge-arrangements/PolygonEdgeArrangements"), { loading: ActivityLoading });

// ─── 영재 ──────────────────────────────────────────────────
// [1] 기이한 소수의 세계
const SieveEratosthenes = dynamic(() => import("./gifted/1-primes/sieve-eratosthenes/SieveEratosthenes"), { loading: ActivityLoading });
const MultiplicativeFunctions = dynamic(() => import("./gifted/1-primes/multiplicative-functions/MultiplicativeFunctions"), { loading: ActivityLoading });
const ZetaExplorer = dynamic(() => import("./gifted/1-primes/zeta-explorer/ZetaExplorer"), { loading: ActivityLoading });
const ZetaArithmetic = dynamic(() => import("./gifted/1-primes/zeta-arithmetic/ZetaArithmetic"), { loading: ActivityLoading });
// [2] 시어핀스키 삼각형과 카오스 게임
const DoublePendulum = dynamic(() => import("./gifted/2-sierpinski-chaos/double-pendulum/DoublePendulum"), { loading: ActivityLoading });
const LorenzButterfly = dynamic(() => import("./gifted/2-sierpinski-chaos/lorenz-butterfly/LorenzButterfly"), { loading: ActivityLoading });
const LorenzAttractor = dynamic(() => import("./gifted/2-sierpinski-chaos/lorenz-attractor/LorenzAttractor"), { loading: ActivityLoading });
const FractalDimensions = dynamic(() => import("./gifted/2-sierpinski-chaos/fractal-dimensions/FractalDimensions"), { loading: ActivityLoading });
const SierpinskiProps = dynamic(() => import("./gifted/2-sierpinski-chaos/sierpinski-props/SierpinskiProps"), { loading: ActivityLoading });
const ChaosgameAddress = dynamic(() => import("./gifted/2-sierpinski-chaos/chaosgame-address/ChaosgameAddress"), { loading: ActivityLoading });
const ChaosgameBu = dynamic(() => import("./gifted/2-sierpinski-chaos/chaosgame-bu/ChaosgameBu"), { loading: ActivityLoading });
// [3] 사진과 그림을 활용한 시선
const VanishingPointDraw = dynamic(() => import("./gifted/3-perspective-art/vanishing-point-draw/VanishingPointDraw"), { loading: ActivityLoading });
const MeasuringPointDistance = dynamic(() => import("./gifted/3-perspective-art/measuring-point-distance/MeasuringPointDistance"), { loading: ActivityLoading });
const AmbassadorsSkull = dynamic(() => import("./gifted/3-perspective-art/ambassadors-skull/AmbassadorsSkull"), { loading: ActivityLoading });
const PerspectiveProjection = dynamic(() => import("./gifted/3-perspective-art/perspective-projection/PerspectiveProjection"), { loading: ActivityLoading });
const HarmonicPerspective = dynamic(() => import("./gifted/3-perspective-art/harmonic-perspective/HarmonicPerspective"), { loading: ActivityLoading });
const TrinityDistance = dynamic(() => import("./gifted/3-perspective-art/trinity-distance/TrinityDistance"), { loading: ActivityLoading });
// [4] 작도 게임
const EuclideaWarmup = dynamic(() => import("./gifted/4-euclidea/euclidea-warmup/EuclideaWarmup"), { loading: ActivityLoading });
const EuclideaToolSteps = dynamic(() => import("./gifted/4-euclidea/euclidea-tool-steps/EuclideaToolSteps"), { loading: ActivityLoading });
const EuclideaBingo = dynamic(() => import("./gifted/4-euclidea/euclidea-bingo/EuclideaBingo"), { loading: ActivityLoading });

// 이식 완료된 미니활동: activitySlug(임포트된 "<folder>/<slug>") → React 컴포넌트.
// 자체 렌더(추가 props 불필요). 등록되지 않은 슬러그는 ActivityRenderer 가 '준비 중'으로 표시.
// (probability-simulator 는 제출 props 가 많아 ActivityRenderer 에서 별도 처리한다.)
// 파일은 교과/중단원 폴더로 정리: components/activities/<교과>/<중단원>/<활동>/.
// 키 목록은 activitySlugs.ts 와 정확히 같아야 한다(satisfies 로 타입 검사 — 아래 끝).
const REGISTRY = {
  // ── 공통수학 ──
  "common/mini/poly_sort_game": PolySortGame,
  "common/mini/poly_add_sub_game": PolyAddSubGame,
  "common/mini/poly_mul_expand": PolyMulExpand,
  "common/mini/algebra_tile_formulas": AlgebraTileFormulas,
  "common/mini/gelosia_mul": GelosiaMul,
  "common/mini/synthetic_div_principle": SyntheticDivPrinciple,
  "common/mini/remainder_same_expressions": RemainderSameExpressions,
  "common/mini/synthetic_div_spreadsheet": SyntheticDivSpreadsheet,
  "common/mini/gelosia_div": GelosiaDiv,
  "common/mini/identity_game": IdentityGame,
  "common/mini/undefined_coefficients": UndefinedCoefficients,
  "common/mini/power_remainder_booster": PowerRemainderBooster,
  "common/mini/factor_candidate_radar": FactorCandidateRadar,
  "common/mini/prime_composite_lock": PrimeCompositeLock,
  "common/mini/factor_pathfinder_arcade": FactorPathfinderArcade,
  "common/mini/complex_number_terms": ComplexNumberTerms,
  "common/mini/complex_arithmetic_game": ComplexArithmeticGame,
  "common/mini/imaginary_unit_cycle": ImaginaryUnitCycle,
  "common/mini/negative_sqrt_trap": NegativeSqrtTrap,
  "common/mini/conjugate_roots_explorer": ConjugateRootsExplorer,
  "common/mini/vieta_roots_game": VietaRootsGame,
  "common/mini/quad_func_equation_explorer": QuadFuncEquationExplorer,
  "common/mini/quad_line_position_explorer": QuadLinePositionExplorer,
  "common/mini/quad_maxmin_explorer": QuadMaxminExplorer,
  "common/mini/quad_maxmin_reallife": QuadMaxminReallife,
  "common/mini/quad_bridge_curve_fit": QuadBridgeCurveFit,
  "common/mini/cubic_quartic_equation_explorer": CubicQuarticEquationExplorer,
  "common/mini/equation_history_flash": EquationHistoryFlash,
  "common/mini/omega_law_explorer": OmegaLawExplorer,
  "common/mini/babylonian_cubic_solver": BabylonianCubicSolver,
  "common/mini/simultaneous_quadratic_quiz": SimultaneousQuadraticQuiz,
  "common/mini/linear_ineq_system_explorer": LinearIneqSystemExplorer,
  "common/mini/abs_value_ineq_explorer": AbsValueIneqExplorer,
  "common/mini/quad_ineq_graph_explorer": QuadIneqGraphExplorer,
  "common/mini/quad_ineq_maxmin_reallife": QuadIneqMaxminReallife,
  "common/mini/dice_counting_explorer": DiceCountingExplorer,
  "common/mini/addition_multiplication_rule": AdditionMultiplicationRule,
  "common/mini/permutation_reallife_explorer": PermutationReallifeExplorer,
  "common/mini/permutation_identity_explorer": PermutationIdentityExplorer,
  "common/mini/combination_reallife_explorer": CombinationReallifeExplorer,
  "common/mini/perm_comb_growth_race": PermCombGrowthRace,
  "common/mini/combination_identity_explorer": CombinationIdentityExplorer,
  "common/mini/combination_application_explorer": CombinationApplicationExplorer,
  "common/mini/counting_daily_sumin": CountingDailySumin,
  "common/mini/map_coloring_explorer": MapColoringExplorer,
  "common/mini/matrix_pixel_explorer": MatrixPixelExplorer,
  "common/mini/matrix_equality_game": MatrixEqualityGame,
  "common/mini/matrix_ops_explore": MatrixOpsExplore,
  "common/mini/matrix_mul_reallife": MatrixMulReallife,
  "common/mini/matrix_card_dice_game": MatrixCardDiceGame,
  "common/mini/matrix_cipher_explorer": MatrixCipherExplorer,
  "common/mini/matrix_population_migration": MatrixPopulationMigration,

  // ── 공통수학2 ──
  "common2/mini/two_point_distance": TwoPointDistanceLab,
  "common2/mini/internal_division_lab": InternalDivisionLab,
  "common2/mini/centroid_lab": CentroidLab,
  "common2/mini/block_stacking_lab": BlockStackingLab,
  "common2/mini/line_equation_lab": LineEquationLab,
  "common2/mini/two_lines_relation_lab": TwoLinesRelationLab,
  "common2/mini/point_line_distance_lab": PointLineDistanceLab,
  "common2/mini/parallel_perp_lab": ParallelPerpLab,
  "common2/mini/circle_equation_lab": CircleEquationLab,
  "common2/mini/circle_general_form_lab": CircleGeneralFormLab,
  "common2/mini/tangent_axis_circle_lab": TangentAxisCircleLab,
  "common2/mini/apollonius_circle_lab": ApolloniusCircleLab,
  "common2/mini/circle_line_relation_lab": CircleLineRelationLab,
  "common2/mini/circle_tangent_line_lab": CircleTangentLineLab,
  "common2/mini/translation_lab": TranslationLab,
  "common2/mini/reflection_lab": ReflectionLab,
  "common2/mini/line_yx_reflection_lab": LineYxReflectionLab,
  "common2/mini/general_symmetry_lab": GeneralSymmetryLab,
  "common2/mini/shortest_path_lab": ShortestPathLab,
  "common2/mini/tessellation_lab": TessellationLab,
  "common2/mini/move_card_lab": MoveCardLab,
  "common2/mini/set_notation_lab": SetNotationLab,
  "common2/mini/set_game_lab": SetGameLab,
  "common2/mini/subset_lab": SubsetLab,
  "common2/mini/subset_count_lab": SubsetCountLab,
  "common2/mini/union_intersection_lab": UnionIntersectionLab,
  "common2/mini/set_law_lab": SetLawLab,
  "common2/mini/complement_lab": ComplementLab,
  "common2/mini/de_morgan_lab": DeMorganLab,
  "common2/mini/set_machine_lab": SetMachineLab,
  "common2/mini/proposition_lab": PropositionLab,
  "common2/mini/negation_lab": NegationLab,
  "common2/mini/quantifier_lab": QuantifierLab,
  "common2/mini/conditional_truth_lab": ConditionalTruthLab,
  "common2/mini/converse_contrapositive_lab": ConverseContrapositiveLab,
  "common2/mini/necessary_sufficient_lab": NecessarySufficientLab,
  "common2/mini/proof_basics_lab": ProofBasicsLab,
  "common2/mini/indirect_proof_lab": IndirectProofLab,
  "common2/mini/absolute_inequality_lab": AbsoluteInequalityLab,
  "common2/mini/function_basics_lab": FunctionBasicsLab,
  "common2/mini/function_types_lab": FunctionTypesLab,
  "common2/mini/composite_function_lab": CompositeFunctionLab,
  "common2/mini/inverse_function_lab": InverseFunctionLab,
  "common2/mini/inverse_graph_lab": InverseGraphLab,
  "common2/mini/cipher_inverse_lab": CipherInverseLab,
  "common2/mini/rational_basics_lab": RationalBasicsLab,
  "common2/mini/rational_graph_lab": RationalGraphLab,
  "common2/mini/irrational_basics_lab": IrrationalBasicsLab,
  "common2/mini/irrational_graph_lab": IrrationalGraphLab,
  "common2/mini/irrational_life_lab": IrrationalLifeLab,
  "common2/mini/function_art_lab": FunctionArtLab,

  // ── 경제수학 ──
  "economics/mini/stock_index_lab": StockIndexLab,
  "economics/mini/gdp_growth_lab": GdpGrowthLab,
  "economics/mini/percentage_point_lab": PercentagePointLab,
  "economics/mini/employment_lab": EmploymentLab,
  "economics/mini/exchange_rate_lab": ExchangeRateLab,
  "economics/mini/exchange_impact_lab": ExchangeImpactLab,
  "economics/mini/bigmac_index_lab": BigMacLab,
  "economics/mini/exchange_smart_lab": ExchangeSmartLab,
  "economics/mini/tax_lab": TaxLab,
  "economics/mini/tax_rates_lab": TaxRatesLab,
  "economics/mini/income_tax_lab": IncomeTaxLab,
  "economics/mini/corporate_tax_lab": CorporateTaxLab,
  "economics/mini/vat_lab": VatLab,
  "economics/mini/excise_tax_lab": ExciseTaxLab,
  "economics/mini/customs_lab": CustomsLab,
  "economics/mini/interest_rate_lab": InterestRateLab,
  "economics/mini/simple_interest_lab": SimpleInterestLab,
  "economics/mini/compound_interest_lab": CompoundInterestLab,
  "economics/mini/rule_of_72_lab": RuleOf72Lab,
  "economics/mini/continuous_compound_lab": ContinuousCompoundLab,
  "economics/mini/installment_savings_lab": InstallmentSavingsLab,
  "economics/mini/present_value_lab": PresentValueLab,
  "economics/mini/pension_lab": PensionLab,
  "economics/mini/budget_life_lab": BudgetLifeLab,
  "economics/mini/production_function_lab": ProductionFunctionLab,
  "economics/mini/cost_function_lab": CostFunctionLab,
  "economics/mini/demand_supply_lab": DemandSupplyLab,
  "economics/mini/demand_forecast_lab": DemandForecastLab,
  "economics/mini/utility_function_lab": UtilityFunctionLab,
  "economics/mini/ordinal_cardinal_lab": OrdinalCardinalLab,
  "economics/mini/equilibrium_price_lab": EquilibriumPriceLab,
  "economics/mini/market_adjust_lab": MarketAdjustLab,
  "economics/mini/equilibrium_change_lab": EquilibriumChangeLab,
  "economics/mini/tax_explorer_lab": TaxExplorerLab,
  "economics/mini/inflation_lab": InflationLab,
  "economics/mini/region_lab": RegionLab,
  "economics/mini/system_region_lab": SystemRegionLab,
  "economics/mini/linear_programming_lab": LinearProgrammingLab,
  "economics/mini/polygon_region_lab": PolygonRegionLab,
  "economics/mini/matrix_lab": MatrixLab,
  "economics/mini/row_sum_mean_lab": RowSumMeanLab,
  "economics/mini/inverse_matrix_lab": InverseMatrixLab,
  "economics/mini/linear_system_lab": LinearSystemLab,
  "economics/mini/matrix_use_lab": MatrixUseLab,
  "economics/mini/limit_lab": LimitLab,
  "economics/mini/derivative_lab": DerivativeLab,
  "economics/mini/marginal_lab": MarginalLab,
  "economics/mini/dilemma_lab": DilemmaLab,
  "economics/mini/extremum_lab": ExtremumLab,
  "economics/mini/graph_shape_lab": ShapeLab,
  "economics/mini/elasticity_lab": ElasticityLab,
  "economics/mini/supply_elasticity_lab": SupplyElasticityLab,
  "economics/mini/elasticity_graph_lab": ElasticityGraphLab,
  "economics/mini/optimization_lab": OptimizationLab,

  // ── 확률과통계 ──
  "probability_new/mini/rep_perm_password": RepPermPassword,
  "probability_new/mini/rep_perm_morse": RepPermMorse,
  "probability_new/mini/rep_perm_tiles": RepPermTiles,
  "probability_new/mini/rep_perm_dice": RepPermDice,
  "probability_new/mini/tricolor_flag_perm": TricolorFlagPerm,
  "probability_new/mini/cube_path_perm": CubePathPerm,
  "probability_new/mini/word_diamond_perm": WordDiamondPerm,
  "probability_new/mini/rep_comb_stars_bars": RepCombStarsBars,
  "probability_new/mini/poly_expand_term_count": PolyExpandTermCount,
  "probability_new/mini/function_count_lab": FunctionCountLab,
  "probability_new/mini/binomial_coeff_viz": BinomialCoeffViz,
  "probability_new/mini/binomial_theorem_apply": BinomialTheoremApply,
  "probability_new/mini/galton_board": GaltonBoard,
  "probability_new/mini/pascal_triangle_properties": PascalTriangleProperties,
  "probability_new/mini/polygon_count_circles": PolygonCountCircles,
  "probability_new/mini/pascal_fractal": PascalFractal,
  "probability_new/mini/morra_game": MorraGame,
  "probability_new/mini/trial_event_vocab_game": TrialEventVocabGame,
  "probability_new/mini/weird_dice_sim": WeirdDiceSim,
  "probability_new/mini/statistical_prob_sim": StatisticalProbSim,
  "probability_new/mini/stat_prob_experiment": StatProbExperiment,
  // ⚠️ dice_lab 은 커리큘럼에서 구 교과 슬러그(probability/mini/...)로 임포트됨
  "probability/mini/dice_lab": DiceLab,
  "probability_new/mini/buffon_needle_mini": BuffonNeedle,
  "probability_new/mini/bertrand_paradox_mini": BertrandParadox,
  "probability_new/mini/prob_basic_properties": ProbBasicProperties,
  "probability_new/mini/prob_addition_theorem": ProbAdditionTheorem,
  "probability_new/mini/birthday_paradox_mini": BirthdayParadoxMini,
  "probability_new/mini/simpsons_paradox_mini": SimpsonsParadoxMini,
  // ⚠️ odd_prime_conditional 은 커리큘럼에서 구 교과 슬러그(probability/mini/...)로 임포트됨
  "probability/mini/odd_prime_conditional": OddPrimeConditional,
  "probability_new/mini/conditional_prob_explorer": ConditionalProbExplorer,
  "probability_new/mini/bayes_theorem_mini": BayesTheoremMini,
  // ⚠️ monty_hall_mini 는 커리큘럼에서 구 교과 슬러그(probability/mini/...)로 임포트됨
  "probability/mini/monty_hall_mini": MontyHallMini,
  "probability_new/mini/nontransitive_dice": NontransitiveDice,
  "probability_new/mini/independence_vs_exclusive": IndependenceVsExclusive,
  "probability_new/mini/de_mere_letter": DeMereLetter,
  "probability_new/mini/independent_trial_apply": IndependentTrialApply,
  "probability_new/mini/random_response_survey": RandomResponseSurvey,
  "probability_new/mini/monte_carlo_sim": MonteCarloSim,
  "probability_new/mini/rv_classify_game": RvClassifyGame,
  "probability_new/mini/distribution_zoo": DistributionZoo,
  "probability_new/mini/seunggyeongdo_sim": SeunggyeongdoSim,
  "probability_new/mini/axb_number_line_lab": AxbNumberLineLab,
  "probability_new/mini/rv_mean_var_lab": RvMeanVarLab,
  "probability_new/mini/rv_spreadsheet_lab": RvSpreadsheetLab,
  "probability_new/mini/binomial_mean_var_explorer": BinomialMeanVarExplorer,
  "probability_new/mini/binomial_graph_sim": BinomialGraphSim,
  "probability_new/mini/lln_binomial_simple": LlnBinomialSimple,
  "probability_new/mini/hardy_weinberg_mini": HardyWeinbergMini,
  "probability_new/mini/normal_compare_p5": NormalCompareP5,
  "probability_new/mini/std_normal_table_quiz": StdNormalTableQuiz,
  "probability_new/mini/binom_normal_approx": BinomNormalApprox,
  "probability_new/mini/census_or_sample_quiz": CensusOrSampleQuiz,
  "probability_new/mini/random_sampling_lab": RandomSamplingLab,
  "probability_new/mini/sampling_methods_lab": SamplingMethodsLab,
  "probability_new/mini/pop_sample_mean_lab": PopSampleMeanLab,
  "probability_new/mini/sample_variance_n1_lab": SampleVarianceN1Lab,
  "probability_new/mini/sample_mean_dist_lab": SampleMeanDistLab,
  "probability_new/mini/sampling_mean_relation_lab": SamplingMeanRelationLab,
  "probability_new/mini/ci_confidence_tradeoff_lab": CiConfidenceTradeoffLab,
  "probability_new/mini/ci_meaning_lab": CiMeaningLab,
  "probability_new/mini/ci_length_factors_lab": CiLengthFactorsLab,
  "probability_new/mini/sample_proportion_dist_lab": SampleProportionDistLab,
  "probability_new/mini/ci_proportion_lab": CiProportionLab,
  "probability_new/mini/ci_proportion_news_lab": CiProportionNewsLab,
  // 교육과정 외(X) — subject="probability"(구) 슬러그로 임포트됨
  "probability/mini/circular_perm_anchor_p5": CircularPermAnchor,
  "probability/mini/polygon_edge_arrangements_p5": PolygonEdgeArrangements,

  // ── 영재 ──
  // ⚠️ 영재 _units.py 는 slug 가 평문(예: "euclidea_warmup") 이라 SQL 임포트 결과가
  // "gifted/<slug>" 형식 (확통·공통수학의 "<subject>/mini/<slug>" 와 다름).
  "gifted/sieve_eratosthenes": SieveEratosthenes,
  "gifted/multiplicative_functions": MultiplicativeFunctions,
  "gifted/zeta_explorer": ZetaExplorer,
  "gifted/zeta_arithmetic": ZetaArithmetic,
  "gifted/double_pendulum": DoublePendulum,
  "gifted/lorenz_butterfly": LorenzButterfly,
  "gifted/lorenz_attractor": LorenzAttractor,
  "gifted/fractal_dimensions": FractalDimensions,
  "gifted/sierpinski_props": SierpinskiProps,
  "gifted/chaosgame_address": ChaosgameAddress,
  // 카오스 게임(BU) — 영재 _units.py 에서 subject="etc", slug="chaosgame"
  // → SQL 임포트 결과 슬러그 "etc/chaosgame".
  "etc/chaosgame": ChaosgameBu,
  // 확률통계와 컴포넌트 공유 — ReflectionForm 이 gifted/ slug 면 자동 생략.
  "gifted/galton_board": GaltonBoard,
  "gifted/pascal_triangle_props": PascalTriangleProperties,
  "gifted/pascal_fractal": PascalFractal,
  "gifted/vanishing_point_draw": VanishingPointDraw,
  "gifted/measuring_point_distance": MeasuringPointDistance,
  "gifted/ambassadors_skull": AmbassadorsSkull,
  "gifted/perspective_projection": PerspectiveProjection,
  "gifted/harmonic_perspective": HarmonicPerspective,
  "gifted/trinity_distance": TrinityDistance,
  "gifted/euclidea_warmup": EuclideaWarmup,
  "gifted/euclidea_tool_steps": EuclideaToolSteps,
  "gifted/euclidea_bingo": EuclideaBingo,
} satisfies Record<ActivitySlug, ComponentType>;

// 사용처는 임의의 문자열 슬러그로 찾으므로 string 키로 내보낸다.
export const ACTIVITY_REGISTRY: Record<string, ComponentType> = REGISTRY;

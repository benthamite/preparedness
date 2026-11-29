import math
L0,LR=0.25,0.5
def R_of(D): return min(max(0.3*D,2.0),6.0)
def L(t,D):
    tT=2027.0+D
    if t<=2023: return 0.0
    if t<=2027: return L0*(t-2023)/4
    if t>=tT: return 1.0
    R=R_of(D)
    if D<=R: return L0+(1-L0)*(t-2027)/D
    Ls=L0+(LR-L0)*min(1,(D-R)/R)
    ts=tT-R
    if t<=ts: return L0+(Ls-L0)*(t-2027)/(D-R)
    return Ls+(1-Ls)*(t-ts)/R
def E(t,D,lag,rho): return L(t,D)-(1-rho)*L(t-lag,D)
def p(y,D,b,U,lag,rho,g): return b*(1+U*E(y+0.5,D,lag,rho)**g)
def mix(f,D,s=0.7):
    k=math.exp(1.2816*s)
    return 0.3*f(D/k)+0.4*f(D)+0.3*f(D*k)
def xfac(D): return min(1.5,(D/5.0)**-0.3)
def xw(y,D):
    tT=2027+D; t=y+0.5
    # triangle support tT-2..tT+3 peak tT, integrate over year by midpoint (approx, normalised below)
    def tri(u):
        if u<=tT-2 or u>=tT+3: return 0
        return (u-(tT-2))/2 if u<=tT else (tT+3-u)/3
    n=20; return sum(tri(y+(i+0.5)/n) for i in range(n))/n/2.5
b,U,lag,rho,g=0.003,5,4,0.15,1.0
yrs=list(range(2027,2037))+[2040,2044,2045,2046,2048,2050]
for T in (2029,2032,2045):
    D=T+0.5-2027
    print("T",T,"D",D,"R",R_of(D))
    print(" L   ",[round(L(y+.5,D),2) for y in yrs])
    print(" E   ",[round(E(y+.5,D,lag,rho),2) for y in yrs])
    print(" p%  ",[round(100*p(y,D,b,U,lag,rho,g),2) for y in yrs])
    print(" pmix",[round(100*mix(lambda d:p(y,d,b,U,lag,rho,g),D),2) for y in yrs])
    c=1; cm=1
    for y in range(2027,2032):
        c*=1-p(y,D,b,U,lag,rho,g); cm*=1-mix(lambda d:p(y,d,b,U,lag,rho,g),D)
    print(" 5y cum point %.2f%% mix %.2f%% baseline %.2f%%"%(100*(1-c),100*(1-cm),100*(1-(1-b)**5)))
    ex=sum(p(y,D,b,U,lag,rho,g)-b for y in range(2027,int(T)+lag+2))
    print(" excess to T+lag: %.2f%% over %d yrs"%(100*ex,int(T)+lag+2-2027))
    for X,name in ((0.005,'scept'),(0.05,'mid'),(0.5,'conc')):
        P=min(0.95,X*xfac(D))
        print("  x",name,"total %.3f"%P,[round(100*P*xw(y,D),2) for y in range(2027,2036)], "mix5y %.2f%%"%(100*mix(lambda d: min(.95,X*xfac(d))*sum(xw(y,d) for y in range(2027,2032)),D)))
# family B example: war, gamma 1.5, lag 3, rho .1, U=1, b=0.5%
print("war")
for T in (2029,2032,2045):
    D=T+0.5-2027
    print(T,[round(100*p(y,D,0.005,1.0,3,0.1,1.5),2) for y in yrs])

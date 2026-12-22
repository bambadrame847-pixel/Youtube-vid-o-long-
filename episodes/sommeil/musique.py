"""Partition de « What If You Never Slept Again? » : un climat par séquence, thème de la Lune en fil rouge."""
from musique import *
LUNE=['76:0:2 79:2:1 83:3:1','81:0:3 79:3:1','76:0:2 72:2:1 74:3:1','76:0:4','76:0:2 79:2:1 83:3:1','84:0:3 83:3:1','81:0:2 79:2:1 76:3:1','74:0:4']; GL='Am9 Fmaj7 Cadd9 Em7 Am9 Fmaj7 Dm7 G'
VALSE=['76:0:2 79:2:1','83:0:3','81:0:2 79:2:1','76:0:3','76:0:2 79:2:1','84:0:3','83:0:1 81:1:1 79:2:1','81:0:3']; GV='C Em F C Am F Dm7 G'
JOUR=['67:0:.5 72:.5:.5 76:1:1 74:2:.5 72:2.5:.5 69:3:1','67:0:1.5 69:1.5:.5 72:2:1.5','69:0:.5 72:.5:.5 77:1:1 76:2:.5 74:2.5:.5 72:3:1','74:0:1 71:1:1 67:2:1.5','67:0:.5 72:.5:.5 76:1:1 79:2:.5 76:2.5:.5 74:3:1','72:0:.5 74:.5:.5 76:1:1 81:2:1.5','77:0:.5 76:.5:.5 74:1:.5 72:1.5:.5 71:2:.5 74:2.5:.5 77:3:1','72:0:1 79:1:.5 84:2:1']; GJ='C Am F G C Am Dm7 C'
tique=lambda *_:hh(); BR=(1,3)
def compose(bus,A):
    S=lambda a,b,*r,**k:section(bus,A(a),A(b),*r,**k)
    # ---- 1. accroche : nuit mystérieuse
    S(0,'01.09',74,4,'Am9 Fmaj7 Am9 Em7',[nappe(corde,.30),basseP(sub,[(0,0,3.9)],.42,28),arp(celes,[0,2,4,3,5,3],.5,.15,12),apres(2,frappe(rim,[1,3],.10,.3)),apres(4,melo(vibra,LUNE,.20,-.2))],entree=.6,g=0.8)
    S('01.09','01.09^',74,4,'Dm9 E7',[nappe(corde,.34),basseP(sub,[(0,0,3.9)],.5,28),arp(pizz,[0,1,2,3],.25,.14,12)],coupe=.1,g=0.95)
    S('01.09^+.45',33.0,104,4,'Am F C G',[basseP(contre,[(0,0,1),(1.5,0,.5),(2,7,1),(3,0,1)],.55),frappe(kick,[0,1.5,2],.55),frappe(caisse_,[1,3],.4),frappe(hh,[0,.5,1,1.5,2,2.5,3,3.5],.15,.3),plaque(cuivre,[0,2.5],.4,.15,0),melo(siffl,['81:0:1 84:1:.5 88:1.5:1.5 86:3:1','84:0:1 81:1:1 79:2:2'],.34)],coupe=.5,g=1.35)
    # ---- 2. le vœu
    comique=[basseP(contre,[(0,0,.9),(1,7,.9),(2,0,.9),(3,7,.9)],.5),plaque(uke,[.5,1.5,2.5,3.5],.25,.13),frappe(rim,[1,3],.2),frappe(shak,[0,.5,1,1.5,2,2.5,3,3.5],.16,.4)]
    S('02.01','02.07',122,4,GJ,[*comique,apres(1,melo(siffl,JOUR,.21)),apres(4,arp(pizz,[0,2,1,2],.5,.12,12))])
    S('02.07','02.10',112,4,'Am F Dm E7',[basseP(pizz,[(0,0,1),(1,0,1),(2,7,1),(3,0,1)],.5),arp(marim,[0,1,2,3,2,1],.5,.17),frappe(rim,[0,1,2,3],.14)])
    S('02.10','02.13^+.2',126,4,GJ,[*comique,frappe(kick,[0,2],.34),frappe(clap,[1,3],.28),melo(marim,JOUR,.26,.2),apres(4,plaque(cuivre,[0,1.5],.3,.10))])
    S('02.14','02.22',72,4,GL,[nappe(corde,.28),basseP(sub,[(0,0,3.9)],.36,28),arp(harpe,[0,1,2,3,4,3,2,1],.5,.15,0),apres(2,melo(celes,LUNE,.27,.15))],entree=.3,g=0.85)
    S('02.22','02.25',70,4,'Fmaj9 G Am9 Cadd9',[nappe(corde,.34,0),nappe(choeur_,.22,0),basseP(sub,[(0,0,3.9)],.4,28),arp(celes,[0,1,2,3,4,5,6,7],.25,.13,12)],entree=.2)
    S('02.25','03.01',124,4,'C F G C',[*comique,frappe(kick,[0,2],.36),frappe(clap,[1,3],.28),melo(siffl,JOUR,.24)],coupe=.5)
    # ---- 3. la première nuit
    S('03.01','03.04',76,3,'C Am Fmaj7 G',[basseP(contre,[(0,0,1)],.34),plaque(harpe,[1,2],.5,.11),melo(boite,VALSE,.24)],entree=.2,g=0.8)
    lofi=[basseP(basse,[(0,0,1.4),(1.75,0,.25),(2.5,7,.5),(3.25,12,.4)],.42),plaque(epiano,[0,1.5],1.2,.13,0,-.2),frappe(kick,[0,1.75,2.5],.46),frappe(caisse_,[1,3],.26),frappe(hh,[0,.5,1,1.5,2,2.5,3,3.5],.12,.3)]
    S('03.05','03.10',88,4,'Fmaj9 Em7 Am9 Dm9 Fmaj9 G7 Cmaj9 Am9',[*lofi,apres(2,melo(vibra,['','76:.5:.5 79:1:1 81:2.5:1.5','','83:.5:.5 81:1:1 76:2.5:1'],.25,.25))],sw=.16,entree=.2)
    S('03.10','03.12',104,4,'F G Em7 Am F G C C',[*lofi,arp(harpe,[0,1,2,3,4,3,2,1],.5,.12,12),melo(corde,['81:0:2 84:2:2','83:0:3 79:3:1','79:0:2 83:2:2','81:0:4','81:0:2 84:2:2','86:0:3 83:3:1','88:0:4','84:0:4'],.30)],sw=.1,g=1.15)
    S('03.12','03.13',70,4,'Fmaj9 G Cadd9 Cadd9',[nappe(corde,.38),nappe(corde,.22,12),basseP(sub,[(0,0,3.9)],.4,28),arp(harpe,[0,1,2,3,4,5,6,5],.5,.16),melo(corde,['81:0:2 84:2:2','86:0:3 83:3:1','88:0:4','88:0:4'],.32)])
    S('03.13','04.01',116,4,GJ,[*comique,frappe(kick,[0,2],.32),melo(marim,JOUR,.24,.2)])
    # ---- 4. le superpouvoir
    funk=[basseP(basse,[(0,0,.4),(.75,0,.2),(1.5,12,.3),(2,0,.4),(2.75,10,.2),(3.5,7,.3)],.5),frappe(kick,[0,.75,2,2.75],.5),frappe(caisse_,[1,3],.42),frappe(hh,[q/4 for q in range(16)],.10,.3),plaque(guit,[.5,1.25,2.5,3.25],.1,.07,12,.35)]
    S('04.01','04.05',112,4,'Dm7 G7 Dm7 G7 Fmaj7 Em7 Dm7 A7',[*funk,chaque(2,1,plaque(cuivre,[2.5,3],.2,.13)),apres(2,melo(clari,['','74:.5:.5 77:1:.5 81:1.5:1.5','','83:.5:.5 81:1:.5 77:1.5:1.5'],.22))])
    S('04.05','04.10',120,4,'Dm7 Dm7 G7 G7 Bbmaj7 C Dm7 A7',[*funk,frappe(clap,[1,3],.25),chaque(2,0,plaque(cuivre,[0,.75],.2,.15)),apres(2,arp(marim,[0,2,3,4,3,2],.5,.13,12))])
    noir=[basseP(contre,[(0,0,.9),(1,3,.9),(2,7,.9),(3,10,.9)],.52),frappe(balais,[0,1,2,3],.42,.2),frappe(ho,[1,3],.08),plaque(epiano,[1.5,3.5],.3,.11)]
    S('04.10','04.14',118,4,'Dm7 G7 Dm7 Em7 Am7 Dm7 G7 A7',[*noir,apres(1,melo(vibra,['81:.5:1 77:1.5:.5 74:2:1','','79:.5:1 77:1.5:.5 76:2:1','74:.5:.5 76:1:.5 77:1.5:1.5'],.27,.25))],sw=.16)
    S('04.14','04.18',120,4,'Dm7 G7 Fmaj7 A7',[*funk,frappe(clap,[1,3],.25),plaque(cuivre,[0,.75],.2,.13),melo(siffl,['74:0:.5 77:.5:.5 81:1:1 79:2:.5 77:2.5:.5 74:3:1','','81:0:.5 79:.5:.5 77:1:1 76:2:1','73:0:1 76:1:1 81:2:1'],.24)])
    S('04.18','04.19',100,4,'Dm7 A7',[nappe(corde,.26),basseP(pizz,[(q/2,0,.4) for q in range(8)],.36),frappe(tique,[q/4 for q in range(16)],.10)],g=0.8)
    S('04.19','04.21',132,4,'Bb Bb F F Eb Bb F7 Bb',[basseP(contre,[(0,0,.9),(1,4,.9),(2,7,.9),(3,9,.9)],.5),frappe(kick,[0,2],.5),frappe(caisse_,[1,3],.42),frappe(ho,[0,1,1.5,2,3,3.5],.10,.3),plaque(cuivre,[0,1.5,2.5],.25,.17),melo(cuivre,['82:0:.5 86:.5:.5 89:1:1.5 86:3:1','84:0:1.5 82:2:1','81:0:.5 84:.5:.5 89:1:1.5 84:3:1','82:0:2'],.24)],sw=.14,g=1.2)
    S('04.21','05.02',72,4,'Am9 Fmaj7 Dm9 E7',[nappe(corde,.32,-12),basseP(sub,[(0,0,3.9)],.5,28),arp(pizz,[0,None,2,None],.5,.10,12)],entree=.3,g=0.8)
    # ---- 5. la science
    labo=[basseP(pizz,[(0,0,1),(1.5,7,.5),(2,0,1),(3.5,10,.5)],.52,40),arp(marim,[0,2,1,3,2,4,3,1],.5,.16),frappe(rim,[1,3],.17),frappe(tique,[.5,1.5,2.5,3.5],.13,.3)]
    S('05.02','05.08',104,4,'Am7 Dm7 Am7 E7 Fmaj7 Dm7 Bdim E7',[*labo,apres(2,melo(clari,['76:0:1 72:1:.5 69:1.5:1','','77:0:1 74:1:.5 69:1.5:1','68:0:1 71:1:1 76:2:1'],.20)),frappe(kick,[0,2.5],.28)])
    S('05.08','05.09',84,4,'Am9 Bdim',[nappe(corde,.26),basseP(sub,[(0,0,3.9)],.45,28),arp(celes,[0,3,1,4,2],.25,.09,12),frappe(tique,[0,1,2,3],.12)],g=0.8)
    S('05.09','05.13',138,4,'C C G7 G7 F C D7 G7',[basseP(tuba,[(0,0,.6),(2,7,.6)],.42,36),plaque(piano,[1,3],.2,.12,0,-.2),frappe(balais,[1,3],.32),melo(clari,['76:0:.5 77:.5:.5 78:1:.5 79:1.5:1 76:2.5:.5 72:3:1','','74:0:.5 76:.5:.5 77:1:.5 79:1.5:1 74:2.5:.5 71:3:1','','77:0:.5 78:.5:.5 79:1:.5 81:1.5:1 77:2.5:.5','76:0:1 72:1:1','74:0:.5 72:.5:.5 71:1:.5 69:1.5:1','71:0:1 74:1:1 79:2:1'],.23,.25)],sw=.14)
    S('05.13','05.15',66,4,'Dm9 Bb Gm A7',[nappe(corde,.30,-12),basseP(sub,[(0,0,3.9)],.5,28),chaque(1,0,melo(piano,['69:0:3','65:0:3','62:0:3','61:0:3'],.26)),frappe(tique,[0,1,2,3],.10)],entree=.3,g=0.75)
    S('05.15','05.18',108,4,'Am7 Dm7 G7 C Fmaj7 Dm7 E7 Am7',[*labo,frappe(kick,[0,2.5],.3),frappe(caisse_,[1,3],.15),apres(1,melo(siffl,['76:0:.5 77:.5:.5 76:1:1 72:2:1','74:0:.5 76:.5:.5 74:1:1 69:2:1','71:0:1 74:1:1 77:2:1','76:0:2'],.2))])
    S('05.18','06.02',60,4,'Am9 Fmaj7',[nappe(corde,.3,-12),basseP(sub,[(0,0,3.9)],.45,28),melo(celes,['88:0:1 83:2:1','84:0:1 81:2:2'],.14)],entree=.3,g=0.7)
    # ---- 6. le bureau du cerveau
    bossa=[basseP(contre,[(0,0,1.4),(1.5,7,.5),(2,7,1.4),(3.5,0,.5)],.46),frappe(rim,[0,1.5,3],.2),frappe(rim,[5-4,2.5],.14),frappe(shak,[q/2 for q in range(8)],.18,.4),plaque(uke,[0,1.5,2.5],.3,.10)]
    S('06.02','06.04',120,4,'Cmaj7 Am7 Dm7 G7',[*bossa,melo(vibra,['79:0:.5 83:.5:.5 84:1:1 83:2.5:.5','81:0:.5 79:.5:.5 76:1:2','77:0:.5 81:.5:.5 84:1:1 81:2.5:.5','83:0:.5 81:.5:.5 79:1:2'],.27,.2)])
    S('06.04','06.08',116,4,'Fmaj7 Em7 Dm7 G7 Fmaj7 Em7 Dm7 Cmaj7',[*bossa,frappe(kick,[0,2],.24),melo(marim,['77:0:.5 81:.5:.5 84:1:.5 81:1.5:1 79:3:1','','74:0:.5 77:.5:.5 81:1:.5 77:1.5:1 76:3:1','','81:0:1 84:1:1 88:2:1.5','86:0:1 83:1:1 79:2:1.5','77:0:.5 79:.5:.5 81:1:2','84:0:2'],.25,-.1),arp(vibra,[0,None,2,None,1,None],.5,.08,12)])
    S('06.08','06.10',92,4,'Am7 Fmaj7 Dm7 E7',[basseP(pizz,[(0,0,1),(2,0,1)],.5,40),arp(marim,[0,1,2,1],.5,.13),frappe(rim,[1,3],.12),nappe(corde,.18,-12)])
    S('06.10','06.13',62,3,'Am Fmaj7 C E7',[basseP(contre,[(0,0,2)],.32),plaque(piano,[1,2],.6,.07),melo(boite,['76:0:2 79:2:1','81:0:3','79:0:2 76:2:1','74:0:3'],.23)],entree=.3,g=0.75)
    S('06.13','07.01',70,4,'Fmaj9 G Am9 Cmaj9',[nappe(corde,.28),basseP(sub,[(0,0,3.9)],.36,28),melo(piano,LUNE,.26),apres(3,frappe(rim,[1,3],.12))],entree=.3,g=0.8)
    # ---- 7. les fissures
    S('07.01','07.06',100,4,'Am7 E7 Am7 Dm7 F E7 Am7 E7',[basseP(pizz,[(0,0,1),(1.5,1,.5),(2,0,1),(3.5,-1,.5)],.5,40),plaque(pizz,[1,3],.2,.15),frappe(rim,[.5,2.5],.14),apres(1,melo(clari,['76:0:.5 75:.5:.5 76:1:1','','72:0:.5 71:.5:.5 72:1:1','','74:0:1 77:1:1 76:2:1','68:0:2'],.21))],sw=.1)
    S('07.06','07.09',128,4,'Dm Bb Gm A7',[basseP(basse,[(q/2,0,.4) for q in range(8)],.38),frappe(kick,[0,1,2,3],.36),frappe(caisse_,[1,3],.3),plaque(stacc,[0,.75,1.5,2.5],.2,.16),melo(cuivre,['74:0:1 77:1:.5 74:1.5:1','','70:0:1 74:1:.5 69:1.5:1',''],.18)])
    S('07.10','07.14',64,4,GL,[nappe(corde,.22),basseP(sub,[(0,0,3.9)],.3,28),melo(piano,LUNE,.30),apres(4,arp(piano,[0,1,2,1],.5,.08))],entree=.8,g=0.75)
    S('07.14','07.17',60,4,'Am9 Fmaj7 Cadd9 G',[nappe(corde,.26,-12),basseP(sub,[(0,0,3.9)],.34,28),melo(piano,['72:0:3','69:0:3','67:0:3','71:0:2 74:2:2'],.26)],entree=.3,g=0.7)
    S('07.17','07.19',84,3,'C Am F G',[basseP(contre,[(0,0,1)],.34),plaque(uke,[1,2],.2,.09),melo(boite,VALSE,.2)])
    S('07.19','07.22',88,3,GV,[nappe(corde,.22,12),basseP(contre,[(0,0,1)],.36),plaque(harpe,[1,2],.4,.12),melo(celes,VALSE,.24)])
    S('07.22','08.01',58,4,'Am9 Fmaj7 Dm9 Em7 Am9 Fmaj7',[nappe(corde,.28),basseP(sub,[(0,0,3.9)],.36,28),melo(piano,LUNE,.28),chaque(2,1,nappe(choeur_,.12))],entree=.4,coupe=.8,g=0.8)
    # ---- 8. le monde sans sommeil
    S('08.01','08.05',104,4,'Am Dm E7 Am Am F E7 E7',[basseP(contre,[(0,0,.9),(1.5,0,.4),(2,7,.9),(3,4-1,.9)],.5),plaque(stacc,[1,3],.2,.16),frappe(rim,[0,1.5,2,3],.15),melo(clari,['69:0:.5 71:.5:.5 72:1:1.5 71:3:.5 69:3.5:.5','74:0:1.5 77:2:1.5','76:0:.5 74:.5:.5 71:1:1 68:2:1.5','69:0:2'],.24)])
    S('08.05','08.06',132,4,'C G Am F',[*comique,frappe(kick,[0,1,2,3],.4),frappe(clap,[1,3],.4),plaque(cuivre,[0,1.5],.3,.12),melo(siffl,JOUR,.28)],coupe=.06,g=1.2)
    disco=[basseP(basse,[(q/2,12*(q%2),.35) for q in range(8)],.44),frappe(kick,[0,1,2,3],.55),frappe(clap,[1,3],.4),frappe(ho,[.5,1.5,2.5,3.5],.17,.3),plaque(guit,[.5,.75,1.5,2.5,2.75,3.5],.1,.06,12,.35)]
    S('08.06','08.10',122,4,'Am7 Dm7 G7 Cmaj7 Fmaj7 Dm7 E7 Am7',[*disco,melo(corde,['88:0:1 86:1:.5 84:1.5:1.5','','83:0:1 86:1:.5 83:1.5:1.5','','88:0:1 91:1:1 88:2:1','86:0:2','','76:2:.5 80:2.5:.5 83:3:1'],.28),apres(2,plaque(cuivre,[0,1.5],.2,.13))],g=1.15)
    S('08.10','08.15',96,4,'Am Am F E7',[basseP(tuba,[(0,0,.6),(1,0,.6),(2,0,.6),(3,-1,.6)],.44,36),frappe(timb,[0,2],.42),frappe(rim,[q/2 for q in range(8)],.17),frappe(caisse_,[1,3],.28),plaque(stacc,[0,1,2,3],.2,.14),apres(2,melo(cuivre,['69:0:1 72:1:1 76:2:1.5','75:0:1 72:1:1 69:2:1.5','77:0:1 72:1:1 69:2:1.5','68:0:2 71:2:1.5'],.18))])
    S('08.15','08.17',60,4,'Am9 Fmaj7 Cadd9 Em7',[nappe(corde,.28),basseP(sub,[(0,0,3.9)],.36,28),melo(boite,LUNE,.24)],entree=.3,g=0.75)
    S('08.17','08.21',100,4,'Am7 E7 Fmaj7 E7',[basseP(pizz,[(0,0,1),(1.5,1,.5),(2,0,1),(3.5,-1,.5)],.5,40),plaque(pizz,[1,3],.2,.14),frappe(rim,[.5,2.5],.14),melo(clari,['76:0:.5 75:.5:.5 76:1:.5 71:1.5:1','','72:0:.5 71:.5:.5 72:1:.5 69:1.5:1',''],.20)],sw=.1)
    S('08.21','08.22',140,4,'Dm Bb A7 A7',[basseP(basse,[(q/2,0,.4) for q in range(8)],.42),frappe(kick,[0,1,2,3],.42),frappe(caisse_,[1,3],.34),plaque(stacc,[q/2 for q in range(8)],.2,.13)])
    S('08.22','09.01',56,4,'Am9 Fmaj7',[nappe(corde,.32,-12),basseP(sub,[(0,0,3.9)],.45,28),melo(piano,['76:0:2 71:2:2','72:0:4'],.24)],entree=.3,coupe=.8,g=0.8)
    # ---- 9. les rêves débordent
    S('09.01','09.03',60,4,'Am9 Fmaj7 Dm9',[basseP(sub,[(0,0,3.9)],.5,28),nappe(corde,.2,-12),arp(celes,[0,None,None,3,None],.5,.09,12)],entree=.4,g=0.75)
    drole=lambda ins,g:melo(ins,['76:0:1.6 80:2:1','83:0:2.8','81:0:1.6 78:2:1','75:0:2.8','76:0:1.6 79:2:1','84:0:2.8','83:0:1 80:1:1 77:2:1','76:0:2.8'],g)
    S('09.03','09.05',104,3,'C Ebmaj7 F B7 Am F# Dm G7',[basseP(contre,[(0,0,1)],.4),plaque(harpe,[1,2],.4,.12),drole(vibra,.28),nappe(choeur_,.12)],entree=.3)
    S('09.05','09.06',92,4,'Am Dm E7',[basseP(pizz,[(0,0,1),(2,0,1)],.5,40),frappe(tique,[q/2 for q in range(8)],.12),plaque(pizz,[1.5,3.5],.2,.13)])
    S('09.06','09.06@breaks',84,4,'Am Bdim',[nappe(corde,.34,-12),basseP(basse,[(q/4,0,.2) for q in range(16)],.32),frappe(timb,[0,1,2,3],.3)],fin=lambda b,d:b.put(montcym(),max(0,d-2.),.9),coupe=.05)
    S('09.06@breaks+.1','09.07',150,3,'C G F G',[basseP(tuba,[(0,0,.8)],.4,36),plaque(cuivre,[1,2],.3,.11),nappe(choeur_,.34,0),frappe(timb,[0],.6),frappe(cymb,[0],.25),arp(celes,[0,1,2,3,4,5],.5,.14,12)],g=1.3)
    S('09.07','09.10',156,3,'C Ebmaj7 F B7 Am F# Dm G7',[basseP(tuba,[(0,0,.8)],.4,36),plaque(uke,[1,2],.2,.14),frappe(kick,[0],.35),frappe(rim,[1,2],.2),drole(clari,.25),apres(4,arp(marim,[0,2,4,3,2,1],.5,.12,12))])
    S('09.10','09.11',150,4,'Dm Bb Gm A7',[basseP(basse,[(q/2,0,.4) for q in range(8)],.44),frappe(kick,[0,1,2,3],.42),frappe(caisse_,[1,3],.3),arp(stacc,[0,1,2,1],.5,.16,12)],fin=lambda b,d:b.put(montcym(),max(0,d-2.),.6))
    S('09.11','09.12',72,4,'Am9 Em7 Fmaj7 Bdim',[nappe(corde,.30),nappe(choeur_,.20,-12),basseP(sub,[(0,0,3.9)],.46,28),arp(boite,[6,5,4,3,2,1,0,1],.5,.15,12)],coupe=.1)
    S('09.12','09.15',58,4,'Cadd9 Am9 Fmaj7 G',[melo(boite,['67:0:.5 72:.5:.5 76:1:1 74:2:.5 72:2.5:.5 69:3:1','67:0:1.5 69:1.5:.5 72:2:2','69:0:.5 72:.5:.5 77:1:1 76:2:.5 74:2.5:.5 72:3:1','74:0:1 71:1:1 67:2:2'],.30),apres(1,nappe(corde,.20)),basseP(sub,[(0,0,3.9)],.2,28)],entree=.5,g=0.7)
    S('09.15','09.16',150,3,'C Ebmaj7 F B7',[basseP(tuba,[(0,0,.8)],.4,36),plaque(cuivre,[1,2],.2,.1),frappe(kick,[0],.4),drole(clari,.22),drole(vibra,.15)],coupe=.12)
    S('09.16','10.01',62,4,'Am9 Fmaj7 Cadd9',[nappe(corde,.26),basseP(sub,[(0,0,3.9)],.34,28),melo(piano,LUNE,.30)],entree=.4,g=0.8)
    # ---- 10. l'addition
    S('10.01','10.05',68,4,GL,[nappe(corde,.27),basseP(sub,[(0,0,3.9)],.36,28),arp(harpe,[0,1,2,3,4,3,2,1],.5,.12),melo(celes,LUNE,.25,.15)],entree=.3,g=0.85)
    S('10.05','10.08',94,4,'Am Dm E7 Am F Dm E7 E7',[basseP(pizz,[(0,0,1),(1,7,1),(2,0,1),(3,7,1)],.5,40),plaque(stacc,[1,3],.2,.12),frappe(rim,[0,1,2,3],.14),melo(clari,['69:0:.5 71:.5:.5 72:1:1.5','','71:0:.5 72:.5:.5 74:1:1.5','','77:0:1 74:1:1 69:2:1','','76:0:1 80:1:1 83:2:1',''],.2),chaque(2,1,frappe(timb,[0],.4))])
    S('10.08','10.11',58,4,'Fmaj7 G Am9 Cadd9',[nappe(corde,.32),basseP(sub,[(0,0,3.9)],.38,28),melo(piano,LUNE,.28)],entree=.3,g=0.8)
    S('10.11','10.12',66,4,'Fmaj9 G Am9',[nappe(corde,.30),nappe(choeur_,.16),basseP(sub,[(0,0,3.9)],.38,28),melo(celes,LUNE,.24)])
    S('10.12','10.13',60,4,'Am9 Am9',[nappe(corde,.18,-12)],entree=.2,g=0.6)
    S('10.13','10.16',74,4,'Fmaj9 G Cadd9 Am9 Fmaj9 G',[nappe(corde,.34),nappe(corde,.20,12),basseP(sub,[(0,0,3.9)],.42,28),arp(harpe,[0,1,2,3,4,5,4,3],.5,.15),apres(1,melo(corde,['81:0:2 84:2:2','83:0:2 79:2:2','79:0:2 83:2:2','84:0:4','81:0:2 84:2:2','86:0:4'],.26))],entree=.05,g=1.05)
    S('10.17','10.19',80,3,GV,[basseP(contre,[(0,0,1)],.40),plaque(harpe,[1,2],.4,.13),nappe(corde,.24),melo(celes,VALSE,.25)],entree=.3)
    S('10.19','10.22',76,3,GV,[basseP(contre,[(0,0,1)],.40),plaque(harpe,[1,2],.4,.13),nappe(corde,.26),nappe(choeur_,.14),melo(boite,VALSE,.22),melo(corde,VALSE,.26,-.1)],g=1.05)
    S('10.22','11.01',150,3,GV,[basseP(tuba,[(0,0,.9)],.42,36),plaque(corde,[1,2],.5,.22),nappe(choeur_,.3),frappe(timb,[0],.5),chaque(2,0,frappe(cymb,[0],.18)),arp(harpe,[0,1,2,3,4,5],.5,.14,12),melo(corde,VALSE,.36,0,12),melo(celes,VALSE,.22,.1,12)],coupe=.8,g=1.4)
    # ---- 11. le réveil
    S('11.01','11.02',118,4,'C G F C',[plaque(uke,[0,1,1.5,2.5,3,3.5],.3,.20),basseP(contre,[(0,0,1),(2,7,1)],.45),frappe(shak,[q/2 for q in range(8)],.2),melo(siffl,['79:0:1 76:1:.5 79:1.5:1.5','83:0:1 81:1:.5 79:1.5:1.5'],.28)],coupe=.02)
    S('11.04','11.08',122,4,GJ,[*comique,frappe(kick,[0,2],.32),frappe(clap,[1,3],.22),melo(siffl,JOUR,.22)])
    S('11.08','11.09',72,4,'Fmaj9 G',[nappe(corde,.28),arp(harpe,[0,1,2,3,4,3,2,1],.5,.13),melo(celes,['76:0:2 79:2:1 83:3:1','84:0:3'],.28)],entree=.2)
    S('11.09','11.11^+1.7',116,4,GJ,[*comique,frappe(kick,[0,2],.34),frappe(clap,[1,3],.26),melo(marim,JOUR,.27,.2),apres(2,arp(pizz,[0,2,1,2],.5,.12,12))],coupe=.4)
    S('11.11^+1.7','11.13',124,4,GJ,[*comique,frappe(kick,[0,2],.36),frappe(clap,[1,3],.28),melo(siffl,JOUR,.22)])
    S('11.13','11.15^+2.1',62,4,'Am9 Fmaj7 Dm9 E7',[nappe(corde,.26,-12),basseP(sub,[(0,0,3.9)],.42,28),melo(celes,LUNE,.22),frappe(tique,[0,1,2,3],.09)],entree=.3,coupe=.6,g=0.8)
    FE=A('11.15^')+2.1
    S(FE+4.1,880,138,3,GV,[basseP(tuba,[(0,0,.9)],.42,36),plaque(cuivre,[1,2],.2,.10),frappe(timb,[0],.36),plaque(corde,[1,2],.5,.2),melo(corde,VALSE,.32),melo(celes,VALSE,.22,.1,12)],coupe=.6,g=1.3)
    S(880,898.6,80,4,'Fmaj9 Em7 Dm9 G7 Fmaj9 Cmaj9',[*lofi,melo(vibra,['76:0:2 79:2:1 83:3:1','81:0:3 79:3:1','76:0:2 72:2:1 74:3:1','76:0:4'],.27,.2),nappe(corde,.14)],sw=.16,coupe=1.2,g=1.0)

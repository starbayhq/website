// On the quay, looking into the sunrise.
import { readFileSync } from 'node:fs';
import { boxes, path, place } from './coast.mjs';

export const satellite = place(
  'translate(1668 477) rotate(17) scale(.92)',
  // Solar panels and a dish pointed back at the bay.
  boxes('keel', [-23, -2, 45, 4], [-44, -8, 26, 15], [18, -8, 26, 15]),
  path('hull', 'M-44-8H-18L-29 5H-44ZM18-8H44L32 5H18Z'),
  boxes('metal', [-44, -9, 26, 1.6], [18, -9, 26, 1.6], [-36, -8, 1, 14], [-27, -8, 1, 14], [26, -8, 1, 14], [35, -8, 1, 14]),
  path('keel', 'M-10-6L-5-12H6L10-7V7L3 11H-7L-10 7ZM-1 9H2V15H-1Z'),
  path('metal', 'M-10-6L-5-12H1V6L-7 11L-10 7Z'),
  path('trim', 'M-11-5H9V-1H-11Z'),
  path('hull', 'M-10 13L9 10L6 16L0 19L-6 17Z'),
  path('metal', 'M-10 13L0 11L-3 16L-6 17Z M-1 15H1L3 23H1Z'),
  path('keel', 'M-8-8L-12-18H-10L-6-8Z'),
  boxes('apricot', [-13, -20, 5, 4])
);

export const ship = place(
  'translate(2036 708)',
  // Nozzle and landing gear. Leave daylight under the bell.
  path('ink', 'M-17-45H17L14-27L19-13H-19L-14-27Z'),
  path('rock', 'M-14-27H-6L-9-13H-19ZM-2-27H2V-13H-4Z'),
  boxes('face', [-15, -29, 29, 3]),
  ...[-1, 1].map(side =>
    place(
      `scale(${side} 1)`,
      path('ink', 'M24-76L49-9L45-3L20-61ZM15-43L44-19V-15L15-34Z'),
      path('keel', 'M21-101L39-60L44-30L18-49Z'),
      path(side < 0 ? 'metal' : 'hull', 'M24-93L39-60L44-30L37-35L31-58Z'),
      path('ink', 'M41-7H51L56 0H35Z'),
      boxes('window', [42, -8, 8, 2])
    )
  ),
  // The nose, the broad sunward face and the narrow edge in full light.
  path('keel', 'M0-255L9-240L20-215L27-188L31-158V-90L26-53L18-36H-18L-26-53L-31-90V-158L-27-188L-20-215L-9-240Z'),
  path('hull', 'M0-255L13-216L20-176L21-107L17-61L10-38H-17L-26-53L-31-90V-158L-27-188L-20-215L-9-240Z'),
  path('metal', 'M0-255L-1-213L2-169V-98L-2-67L-10-45L-23-50L-29-94V-165L-23-194L-9-237Z'),
  path('gold', 'M-31-108V-158L-27-188L-20-215L-9-240L-19-207L-25-171L-26-116Z'),
  path('keel', 'M-18-217L0-222L15-219L0-219Z'),
  path('trim', 'M-31-113L2-112V-103L-31-104Z'),
  path('keel', 'M-31-117L31-116V-114L-31-115ZM-31-102L31-101V-99L-31-100Z'),
  path('ink', 'M-26-53H26L18-36H-18Z'),
  path('rock', 'M-26-53H8L5-41H-20Z'),
  path('keel', 'M-11-80L-6-66L-7-6H-14L-16-53Z'),
  path('hull', 'M-11-80L-12-30L-14-6L-18-54Z'),
  path('ink', 'M-17-7H-5L-2 0H-20Z'),
  // Sloped windscreen and the two ports below it.
  path('ink', 'M-27-184L-21-198H3L12-183V-165H-24L-29-170Z'),
  path('glass', 'M-24-183L-19-194H-5V-170H-26ZM-2-194H1L8-182V-170H-2Z'),
  path('lamp', 'M-24-183L-19-194H-6L-26-174Z'),
  boxes('keel', [-22, -148, 7, 10], [-9, -148, 7, 10], [11, -90, 4, 24]),
  boxes('glass', [-20, -146, 3, 6], [-7, -146, 3, 6]),
  path('metal', 'M-17-54L-11-80L-14-35L-14-6L-16-6Z'),
  boxes('metal', [10, -112, 5, 3], [19, -112, 5, 3])
);

// The distant monitor uses the same sunrise as the close-up of Deck at the foot of the page.
const deck = readFileSync('src/assets/art/deck.svg', 'utf8');
const sunrise = deck.match(/<g id="terminal-sunrise"[^>]*>(?:\s*<path [^>]*\/>)+\s*<\/g>/)?.[0];
if (!sunrise) throw new Error('Missing terminal sunrise in deck.svg. Copy the latest cabin drawing from Deck.');

// Deck’s room and porch chair share a scale. The sill sits above the boards.
const room = place(
  'translate(-2 -12) scale(.22) translate(-1396 -880)',
  // Light from the pendant reaches the gable.
  path('board', 'M1163 869V566L1396 319L1629 566V869Z'),
  path('reflected', 'M1163 600L1396 347L1629 588V824H1163Z'),
  path('amber', 'M1163 856V633L1396 392L1629 598V856L1539 831H1230Z'),
  path('plaster', 'M1219 834V615L1396 447L1554 577V834Z'),
  path('honey', 'M1224 833V624L1312 538L1440 517L1540 767V833Z'),
  path('lamp', 'M1224 788V685L1299 562L1380 551L1517 826L1360 834Z'),
  path('dawn', 'M1256 587H1326L1452 764L1370 827L1224 811V643Z'),
  path('cedar', 'M1163 861L1231 831H1540L1629 854V870H1163Z'),
  path('amber', 'M1224 863L1288 836H1462L1542 864L1448 846L1381 852Z'),
  // Two rows of books in the recess.
  boxes('oak', [1170, 611, 59, 182]),
  boxes('honey', [1191, 646, 11, 46], [1176, 714, 10, 44]),
  path('screen', 'M1207 692L1200 654L1210 651L1218 692ZM1186 718H1198V758H1186Z'),
  path('amber', 'M1175 651H1188V692H1175ZM1201 758L1195 711L1208 710L1215 758Z'),
  boxes('cedar', [1172, 691, 51, 9], [1172, 758, 51, 9]),
  // A hanging vine above the desk.
  boxes('oak', [1480, 583, 141, 10]),
  path('screen', 'M1493 559H1535L1531 583H1497ZM1510 560L1487 543L1472 553V579L1455 567H1467V550L1452 536L1470 539L1472 546L1486 537L1484 530L1498 536L1517 559L1529 541L1547 539L1535 550L1526 550L1519 562Z'),
  // The pendant and its bright lower lip.
  path('ink', 'M1288 516H1293V546H1301V558L1338 580V587H1244V580L1280 558V546H1288Z'),
  path('rock', 'M1251 580L1283 558H1295L1276 580Z'),
  boxes('honey', [1255, 585, 74, 4]),
  // The desk and the drawer fronts.
  path('walnut', 'M1210 738H1589V766H1558V853H1537V766H1300V844L1279 856H1228V766H1210Z'),
  boxes('cedar', [1210, 736, 380, 18], [1233, 769, 46, 26], [1233, 798, 46, 26], [1233, 827, 46, 26]),
  path('plaster', 'M1223 736H1511L1546 751H1219Z'),
  boxes('ink', [1220, 762, 355, 7]),
  // Rubber plant at the right of the window.
  path('screen', 'M1574 709L1559 683L1538 674L1520 645L1547 658L1566 687L1573 697L1569 656L1554 632L1555 598L1574 621L1578 654L1579 687L1587 665L1593 641L1612 625L1608 654L1591 671L1581 699L1595 685L1617 679L1607 694L1588 698L1581 710Z'),
  path('walnut', 'M1549 703H1601L1594 747H1558Z'),
  path('board', 'M1551 707H1575V747H1558Z'),
  // Monitor and stand.
  path('ink', 'M1305 618L1311 612H1474L1480 618V701L1474 706H1403V725L1440 731V737H1336V731L1381 725V706H1311L1305 701Z'),
  boxes('screen', [1312, 619, 161, 80]),
  place('translate(1305 612) scale(.88)', sunrise),
  boxes('amber', [1380, 630, 57, 6]),
  boxes('shoal', [1380, 647, 44, 5], [1380, 663, 31, 5]),
  // Mug and throttle.
  path('screen', 'M1248 715H1278V743L1273 748H1253L1248 742H1238V723H1248ZM1248 728H1243V737H1248Z'),
  path('ink', 'M1283 751L1288 732H1296V725H1281V709H1309V725H1302V732H1314L1320 751Z'),
  boxes('amber', [1284, 712, 22, 10]),
  // The computer on the floor has two round fans.
  path('ink', 'M1493 774H1547V846L1534 853H1493Z'),
  path('shadow', 'M1534 778L1547 775V846L1534 852Z'),
  ...[801, 832].map(y =>
    place(
      `translate(1514 ${y})`,
      path('shoal', 'M0-13A13 13 0 1 1 0 13A13 13 0 1 1 0-13ZM0-9A9 9 0 1 0 0 9A9 9 0 1 0 0-9Z')
    )
  ),
  // The chair faces the screen.
  path('ink', 'M1367 801L1378 793H1419L1429 744L1440 733H1478L1486 741L1479 786L1465 814H1429V837L1477 853V860L1422 848L1366 860V853L1414 837V814H1379Z'),
  path('shadow', 'M1368 801L1379 793H1460L1467 805H1374ZM1422 789L1434 743L1441 739H1476L1466 789Z'),
  path('rock', 'M1426 775L1434 743L1441 739H1476L1446 755L1437 775Z'),
  // The king post ends at the beam above the desk.
  boxes('oak', [1388, 319, 16, 188], [1286, 433, 8, 72], [1498, 433, 8, 72], [1219, 507, 13, 361], [1549, 505, 13, 363]),
  path('oak', 'M1224 501H1568L1586 519H1206Z'),
  path('walnut', 'M1160 880V556L1396 305L1632 556V880H1616V568L1396 332L1175 568V880Z'),
  boxes('walnut', [1163, 865, 465, 15]),
  // The sloping chair on the porch.
  path('ink', 'M972 840L1000 825H1077L1105 750L1141 755L1111 849L1134 921H1114L1080 855H1003L979 921H961L986 851Z'),
  path('cedar', 'M1082 830L1111 749L1141 754L1114 837ZM972 839L1003 822H1113L1082 839Z'),
  path('ink', 'M988 838L997 804H1010L1003 838ZM1084 847L1100 800H1113L1099 847ZM984 799H1121V810H984Z'),
  path('rim', 'M1111 749L1141 754L1139 761L1109 756ZM984 799L1005 794H1121V800H984ZM1094 843H1102L1135 920H1126Z'),
  path('spill', 'M972 839L1003 822H1112L1105 827H1005ZM1094 843H1102L1135 920H1126ZM1104 770L1111 749L1141 754L1138 761L1115 757Z')
);

export const cabin = place(
  'translate(2250 762)',
  // Piles and braces
  boxes('ink', [-143, 0, 7, 67], [-96, 0, 7, 68], [-49, 0, 8, 66], [-2, 0, 8, 67], [45, 0, 8, 59], [94, 0, 8, 31]),
  path('walnut', 'M-141 31L-119 4H-127L-141 20ZM-94 23L-109 3H-116L-94 33ZM-94 32L-70 4H-77L-94 22ZM-45 27L-30 7H-22L-45 37Z'),
  boxes('board', [-143, 9, 2, 51], [-96, 8, 2, 43], [-49, 7, 2, 33], [-2, 7, 2, 50], [45, 7, 2, 37]),
  path('ink', 'M-149 5H109L90 12H-47Z'),
  // Light on the boards between the shadows of the mullions.
  path('walnut', 'M-150-3L-110-13H54L114-21L124-9V-6L54 0H-150Z'),
  path('board', 'M-122-3L-58-13H55L58-3Z'),
  path('spill', 'M-106-3L-53-13H50L55-3Z'),
  path('dawn', 'M-62-3L-32-13H14L-10-3Z'),
  path('cedar', 'M-77-3L-41-13H-38L-70-3ZM11-3L31-13H35L18-3ZM41-3L47-13H51L48-3Z'),
  path('cedar', 'M-132-8H56V-7H-136Z'),
  // Five posts along the dark rail.
  boxes('ink', [-149, -32, 4, 29], [-131, -37, 4, 31], [-112, -41, 4, 30], [-89, -41, 4, 30], [-67, -41, 4, 30]),
  path('ink', 'M-150-32L-111-43H-58V-40H-110L-150-28ZM-148-21L-111-33H-58V-31H-111L-148-19ZM-148-12L-111-25H-58V-23H-111L-148-10Z'),
  path('face', 'M-150-33L-111-44H-58V-42H-111L-150-31Z'),
  path('reflected', 'M-123-41L-111-45H-58V-41H-111ZM-128-37H-126V-6H-128ZM-109-42H-107V-12H-109Z'),
  // The cedar wall and the window facing the woods.
  path('walnut', 'M49-12V-92L115-84V-21Z'),
  boxes('ink', [66, -80, 1, 67], [76, -80, 1, 65], [86, -80, 1, 64], [96, -80, 1, 62], [106, -80, 1, 61]),
  path('ink', 'M54-86L115-81V-53L54-74ZM70-62L104-63V-32L70-28Z'),
  path('board', 'M73-59L101-60V-34L73-31Z'),
  path('plaster', 'M73-59L91-60L74-31H73Z'),
  path('honey', 'M73-59H82L73-43Z'),
  path('walnut', 'M85-61H88V-32H85Z'),
  path('cedar', 'M70-29L104-33V-30L70-26Z'),
  path('shadow', 'M55-12L115-21L124-9L57-2Z'),
  path('reflected', 'M70-26L104-30L115-21L86-17ZM86-17L115-21L124-9L113-8Z'),
  path('spill', 'M91-18L107-20L120-10L115-8Z'),
  // The flue and its folded cap.
  boxes('ink', [58, -159, 14, 35], [55, -163, 20, 5], [56, -156, 18, 2]),
  boxes('rock', [58, -153, 8, 26]),
  path('mist', 'M55-163L58-166H72L75-163Z'),
  // The dark gable follows the edge of the glass.
  path('walnut', 'M-59-12V-85L-2-145L55-85V-12Z'),
  path('cedar', 'M-59-12V-81L-55-85V-12ZM54-12H50V-75Z'),
  room,
  // Standing seams and a line of sky along the ridge.
  path('ink', 'M-72-80L-2-153L75-135L133-80V-68L55-73L-2-140L-64-74H-66L-72-68Z'),
  path('walnut', 'M-66-74L-2-144L62-74H58L-2-140L-62-74Z'),
  path('rock', 'M2-152L75-135L133-80L69-86ZM68-82L133-76V-74L68-80Z'),
  path('shadow', 'M16-149H18L83-84H81ZM32-145H34L96-83H94ZM48-141H50L109-82H107ZM63-138H65L122-81H120Z'),
  path('mist', 'M-72-82L-2-155L75-136L77-134L-2-152L-72-79Z'),
  path('reflected', 'M-59-81L-2-141L55-77L-2-138ZM-56-78H-54V-12H-56ZM50-50L53-12H50Z'),
  // The edge of the landing and the ladder.
  path('ink', 'M-150-1H54L124-7V2L54 10H-150Z'),
  boxes('board', [-151, -3, 205, 4]),
  boxes('rim', [-151, -4, 128, 1.5], [-4, -3, 45, 2]),
  boxes(
    'ink',
    [-130, 1, 3, 65],
    [-114, 1, 3, 65],
    [-128, 15, 15, 2],
    [-128, 25, 15, 2],
    [-128, 35, 15, 2],
    [-128, 45, 15, 2],
    [-128, 55, 15, 2]
  ),
  boxes('cedar', [-130, 10, 1.4, 51], [-114, 10, 1.4, 51]),
  boxes('rim', [-128, 15, 14, 1], [-128, 25, 14, 1], [-128, 35, 14, 1])
);

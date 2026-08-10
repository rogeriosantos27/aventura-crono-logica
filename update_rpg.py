import re

with open('src/components/RPGBattle.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add import
content = content.replace("import { ProfessorRogerio } from './ProfessorRogerio';", "import { ProfessorRogerio } from './ProfessorRogerio';\nimport { FloatingText } from './FloatingText';")

# Add state for damage numbers
content = content.replace("const [animState, setAnimState] = useState<'idle' | 'playerAttack' | 'enemyAttack' | 'enemyDefeated'>('idle');", """const [animState, setAnimState] = useState<'idle' | 'playerAttack' | 'enemyAttack' | 'enemyDefeated'>('idle');
  const [playerDamage, setPlayerDamage] = useState<{id: number, val: number}[]>([]);
  const [enemyDamage, setEnemyDamage] = useState<{id: number, val: number}[]>([]);""")

# Add damage dispatch in handleGuess
# When player attacks:
player_attack_logic = """
      setAnimState('playerAttack');
      setBattleMessage("Acerto Crítico!");
      
      setTimeout(() => {
        const newHp = enemyHp - 1;
        setEnemyHp(newHp);
        setEnemyDamage(prev => [...prev, { id: Date.now(), val: 1 }]);
        
        if (newHp <= 0) {
          setAnimState('enemyDefeated');
          setBattleMessage(`${currentEnemy.name} Derrotado!`);
          setScore(s => s + 1);
          
          setTimeout(() => {
            // Next enemy
            const nextIdx = enemyIndex + 1;
            setEnemyIndex(nextIdx);
            setEnemyHp(ENEMIES[theme][nextIdx % ENEMIES[theme].length].maxHp);
            setAnimState('idle');
            loadNextQuestion();
          }, 2000);
        } else {
          setAnimState('idle');
          loadNextQuestion();
        }
      }, 500);"""

content = re.sub(r"setAnimState\('playerAttack'\);.*?}, 1000\);", player_attack_logic, content, flags=re.DOTALL)

# When enemy attacks:
enemy_attack_logic = """
      setAnimState('enemyAttack');
      setBattleMessage(`${currentEnemy.name} Atacou!`);
      
      setTimeout(() => {
        const newPlayerHp = playerHp - 1;
        setPlayerHp(newPlayerHp);
        setPlayerDamage(prev => [...prev, { id: Date.now(), val: 1 }]);
        
        setTimeout(() => {
          setShowRogerio(true);
          setAnimState('idle');
        }, 1000);
      }, 500);"""

content = re.sub(r"setAnimState\('enemyAttack'\);.*?}, 1000\);", enemy_attack_logic, content, flags=re.DOTALL)

# Now inject floating texts into UI
# Find `<Shield className="w-12 h-12 md:w-16 md:h-16 text-white" />` and wrap its parent with relative if needed.
# Actually let's just put it near the motion div.

player_ui = """
            <motion.div 
              animate={{ 
                x: animState === 'playerAttack' ? [0, 50, 0] : 0,
                rotate: animState === 'enemyAttack' ? [-10, 10, -10, 10, 0] : 0
              }}
              transition={{ duration: 0.3 }}
              className="mt-4 relative"
            >
              <AnimatePresence>
                {playerDamage.map(d => (
                  <div key={d.id} className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                    <FloatingText id={d.id} text={`-${d.val}`} color="text-red-500" onComplete={() => setPlayerDamage(prev => prev.filter(x => x.id !== d.id))} />
                  </div>
                ))}
              </AnimatePresence>
              <div className="w-24 h-24 md:w-32 md:h-32 bg-blue-500/80 border-4 border-blue-200 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Shield className="w-12 h-12 md:w-16 md:h-16 text-white" />
              </div>
            </motion.div>
"""
content = re.sub(r"<motion\.div\s+animate=\{\{\s+x: animState === 'playerAttack'.*?</motion\.div>", player_ui, content, flags=re.DOTALL)

enemy_ui = """
            <motion.div 
              animate={{ 
                x: animState === 'enemyAttack' ? [0, -50, 0] : 0,
                rotate: animState === 'playerAttack' ? [-10, 10, -10, 10, 0] : 0,
                opacity: animState === 'enemyDefeated' ? [1, 0] : 1,
                scale: animState === 'enemyDefeated' ? [1, 0] : 1
              }}
              transition={{ duration: 0.3 }}
              className="mt-4 relative"
            >
              <AnimatePresence>
                {enemyDamage.map(d => (
                  <div key={d.id} className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                    <FloatingText id={d.id} text={`-${d.val}`} color="text-yellow-400" onComplete={() => setEnemyDamage(prev => prev.filter(x => x.id !== d.id))} />
                  </div>
                ))}
              </AnimatePresence>
              <div className={`w-24 h-24 md:w-32 md:h-32 bg-black/80 border-4 border-red-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.5)]`}>
                <EnemyIcon className={`w-12 h-12 md:w-16 md:h-16 ${currentEnemy.color}`} />
              </div>
            </motion.div>
"""
content = re.sub(r"<motion\.div\s+animate=\{\{\s+x: animState === 'enemyAttack'.*?</motion\.div>", enemy_ui, content, flags=re.DOTALL)

with open('src/components/RPGBattle.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

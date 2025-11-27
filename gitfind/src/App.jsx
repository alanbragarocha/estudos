import './App.css'
import Header from './header'
import background from './assets/imagens/background.png'
import List from './ItenList/list'
import { useState } from 'react'

function App() {
  const [ userName, setUserName ] = useState('');
  const [ correctData, setCorrectData ] = useState(null);
  const [ repos, setRepos ] = useState(null);
  const handleGetData = async () => {
    try {
      const response = await fetch(`https://api.github.com/users/${userName}`);
      if (!response.ok) {
        throw new Error('Usuário não encontrado');
      }
      const newUser = await response.json();
      setCorrectData(newUser);

      // Buscar repositórios
      const reposResponse = await fetch(`https://api.github.com/users/${userName}/repos`);
      if (reposResponse.ok) {
        const reposData = await reposResponse.json();
        setRepos(reposData);
      }
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
      alert('Erro ao buscar usuário. Verifique se o nome está correto.');
      setCorrectData(null);
      setRepos(null);
    }
  }

  return (
    <div className='app'>
      <Header />
        <div className='conteudo'>
          <img className='background' src={background} alt="background" />
            <div className='info'>

              <div>
                <input name='usuario' value={userName} onChange={ (e) => setUserName(e.target.value) } />
                <button onClick={handleGetData}>Buscar</button>
              </div>
              {correctData ? (
                <>
                  <div className='profile '>
                    <img src={correctData.avatar_url} className='perfil' alt="avatar" />
                    <div>
                      <h3>{correctData.name || correctData.login}</h3>
                      <span>@{correctData.login}</span>
                      <p>{correctData.bio || 'Sem descrição'}</p>
                    </div>
                  </div>
                  <hr />
                  {repos && repos.length > 0 && (
                    <div>
                      <h4 className='list-title'>Repositórios</h4>
                      {repos.map((repo) => (
                        <List
                          key={repo.id}
                          title={repo.name}
                          description={repo.description || 'Sem descrição'}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className='profile' style={{ textAlign: 'center', padding: '2rem' }}>
                  <p style={{ fontSize: '1.2rem', color: '#888', marginBottom: '1rem' }}>
                    🔍 Busque um usuário do GitHub acima
                  </p>
                  <p style={{ color: '#aaa' }}>
                    Digite o nome de usuário e clique em "Buscar" para ver o perfil e repositórios
                  </p>
                </div>
              )}
            </div>
        </div>

    </div>
  )
}

export default App

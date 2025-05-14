let score = JSON.parse(localStorage.getItem('score'));
      if(score===null){
        score = {
          wins:0,
          loses:0,
          ties:0
        };
      }

      function play(playerch){
        const compch=getcompch();
        let res='';
        if(playerch === compch){
          res='TIE!!';
          score.ties++;
        }
        else if(playerch==='rock'){
          if(compch==='scissors'){
            res='WIN!!';
            score.wins++;
          }
          else {
            res='LOSE!!';
            score.loses++;
          }

        }
        else if(playerch==='paper'){
          if(compch==='rock'){
            res='WIN!!';
            score.wins++;
          } 
          else {
            res='LOSE!!';
            score.loses++;
          }
        }

        else{
          if(compch==='paper'){
             res='WIN!!';
             score.wins++;
          }
          else {
            res='LOSE!!';
            score.loses++;
          }

        }

        localStorage.setItem('score',JSON.stringify(score));
       
        dispscr(playerch,compch,res);
      }


      function getcompch(){
        let ch=Math.random();
        if(ch>=0 && ch<1/3) return 'rock';
        if(ch>=1/3 && ch<2/3) return 'paper';
        if(ch>=2/3 && ch<1) return 'scissors';
      }

      function reset(){
        score.wins=score.loses=score.ties=0;
        //localStorage.removeItem('score');
        alert('score is reset');
        dispscr();
        
      }

      function dispscr(playerch,compch,res){
          document.querySelector('.result').innerHTML = `<p>You ${playerch} - ${compch} Computer<br>
          total score: wins=${score.wins}, loses=${score.loses}, ties=${score.ties}</p>`;
        
      }

      function chkscore(playerch,compch,res){
          alert(`total score: wins=${score.wins}, loses=${score.loses}, ties=${score.ties}`)
      }
      
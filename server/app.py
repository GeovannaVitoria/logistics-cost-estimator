from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/calcular_custo", methods=["POST"])
def calcular_custo():
    dados = request.json # O `request` pega os dados do navegador e o `.json` transforma os dados em dicionário

    # Para cada variável, atribui a chave e um valor padrão para ela
    distancia = dados.get("distancia", 0) 
    carga = dados.get("carga", 0)
    tarifa_km = dados.get("tarifa", 1)

    fator_carga = 1 + (carga / 1000) # Pois aumenta o custo conforme a carga
    custo_total = distancia * tarifa_km * fator_carga

    # Para que o navegar compreenda os valores enviados, deve-se retornar um .json e o `jsonify` é responsável por converter o dicionário em um arquivo json
    return jsonify({
        "custo_total": round(custo_total, 2)
    })

if __name__ == "__main__": # Garante que esse bloco de código seja executado ao rodar o arquivo diretamente.
    app.run(debug=True) # Inicializa o servidor web do Flask
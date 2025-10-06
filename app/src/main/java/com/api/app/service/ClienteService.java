package com.api.app.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.api.app.model.Cliente;
import com.api.app.repository.ClienteRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ClienteService {

    private final ClienteRepository clienteRepository;

    public List<Cliente> todosClientes() {
        List<Cliente> clientes = clienteRepository.findAll();
        return clientes;
    }

    public Cliente encontraCliente(Long id) {
        return clienteRepository.findById(id).orElseThrow(
                () -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Cliente não encontrado"));
    }

    public Cliente adicionaCliente(Cliente cliente) {
        if (clienteRepository.existsByEmail(cliente.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "E-mail já cadastrado");
        }

        return clienteRepository.save(cliente);
    }

    public Cliente atualizaCliente(Long id, Cliente cliente) {
        Cliente clienteAtualizado = encontraCliente(id); // lança 404 se não achar

        clienteAtualizado.setNome(cliente.getNome() != null ? cliente.getNome() : clienteAtualizado.getNome());
        clienteAtualizado.setEmail(cliente.getEmail() != null ? cliente.getEmail() : clienteAtualizado.getEmail());
        clienteAtualizado.setPhone(cliente.getPhone() != null ? cliente.getPhone() : clienteAtualizado.getPhone());
        clienteAtualizado.setStatus(cliente.getStatus() != null ? cliente.getStatus() : clienteAtualizado.getStatus());

        return clienteRepository.save(clienteAtualizado);
    }

    public void deletaCliente(Long id) {
        Cliente cliente = encontraCliente(id);
        clienteRepository.delete(cliente);
    }

}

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

    public Cliente idCliente(Long id) {
        return clienteRepository.findById(id).orElseThrow(
            () -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Cliente não encontrado"
            )
        );
    }

    public Cliente addCliente(Cliente cliente) {
        if (clienteRepository.existsByEmail(cliente.getEmail())) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "E-mail já cadastrado"
            );
        }

        return clienteRepository.save(cliente);
    }

}
